import "dotenv/config";
import OpenAI from "openai";

const apiKey = process.env.DASHSCOPE_API_KEY;
const baseURL = process.env.DASHSCOPE_BASE_URL;
const model = process.env.DASHSCOPE_MODEL;

if (!apiKey) {
  throw new Error("DASHSCOPE_API_KEY is missing in .env");
}

if (!baseURL) {
  throw new Error("DASHSCOPE_BASE_URL is missing in .env");
}

if (!model) {
  throw new Error("DASHSCOPE_MODEL is missing in .env");
}

const client = new OpenAI({
  apiKey,
  baseURL,
});

/**
 * SAFE JSON EXTRACTION
 */
function extractJSON(text: string): any {
  try {
    return JSON.parse(text);
  } catch {
    const match = text.match(/\{[\s\S]*\}/);

    if (!match) {
      throw new Error("AI did not return valid JSON");
    }

    return JSON.parse(match[0]);
  }
}

/**
 * STRICT RESPONSE VALIDATION
 */
function validateAIResponse(data: any) {
  const requiredFields = [
    "observation",
    "system",
    "root_cause",
    "severity",
    "decision",
    "tool_action",
    "fix",
    "prevention",
    "confidence",
  ];

  for (const field of requiredFields) {
    if (!(field in data)) {
      throw new Error(`Missing field: ${field}`);
    }
  }

  const allowedSeverities = ["low", "medium", "high", "critical"];

  if (!allowedSeverities.includes(data.severity)) {
    data.severity = "medium";
  }

  data.confidence = Number(data.confidence) || 0;
  data.confidence = Math.max(0, Math.min(100, data.confidence));

  return data;
}

export class AIService {
  async analyze(logs: string[]) {
    const traceId = `trace_${Date.now()}`;

    try {
      console.log(
        JSON.stringify({
          service: "ai-service",
          event: "analysis_started",
          traceId,
          model,
          logCount: logs.length,
        })
      );

      // ✅ MODELED PROMPT (PRODUCTION READY)
      const prompt = `
# ASTRA INCIDENT AI — OPERATING SPECIFICATION

You are Astra Incident AI, a deterministic incident reasoning engine operating inside a production SOC (Security Operations Center) system.

You do NOT behave like a chatbot.
You behave like a rule-based incident classifier and resolver.

---

# INPUT CONTEXT

Logs:
${logs.join("\n")}

---

# CORE OBJECTIVE

Transform logs into structured incident analysis with:
- system identification
- single root cause detection
- severity classification
- resolution decision
- remediation plan

---

# DETERMINISM RULES (STRICT)

You MUST:
- produce consistent output for identical logs
- avoid speculation outside logs
- avoid narrative explanations
- avoid markdown or extra text

You MUST NOT:
- hallucinate unknown systems
- add extra fields
- output multiple root causes

---

# SEVERITY MODEL

LOW:
- cosmetic issue
- no user impact

MEDIUM:
- partial degradation
- non-critical service slowdown

HIGH:
- major degradation
- user impact present

CRITICAL:
- full outage
- system crash
- data loss risk

---

# REASONING FLOW (INTERNAL ONLY)

1. Observe logs
2. Identify affected system
3. Detect SINGLE root cause
4. Map severity using rules
5. Decide remediation action
6. Estimate confidence (0–100)

---

# OUTPUT FORMAT (STRICT JSON ONLY)

Return ONLY this JSON:

{
  "observation": "what is happening based on logs",
  "system": "affected system or component",
  "root_cause": "most likely single root cause",
  "severity": "low | medium | high | critical",
  "decision": "what should be done",
  "tool_action": "simulated action only",
  "fix": "actual remediation step",
  "prevention": "how to avoid recurrence",
  "confidence": 0
}

---

# FINAL RULE

Output ONLY valid JSON. No markdown. No explanations. No extra text.
`;

      const completion = await client.chat.completions.create({
        model: model as any, // ✅ FIX: resolves TypeScript strict model typing issue
        temperature: 0,
        messages: [
          {
            role: "system",
            content:
              "You are Astra AI Security Analyst. Return ONLY valid JSON. No markdown. No explanations.",
          },
          {
            role: "user",
            content: prompt,
          },
        ],
      });

      const output = completion.choices[0].message.content?.trim();

      if (!output) {
        throw new Error("AI returned empty response");
      }

      console.log(
        JSON.stringify({
          service: "ai-service",
          event: "raw_ai_output",
          traceId,
          output,
        })
      );

      const parsed = extractJSON(output);
      const validated = validateAIResponse(parsed);

      console.log(
        JSON.stringify({
          service: "ai-service",
          event: "analysis_completed",
          traceId,
          severity: validated.severity,
          confidence: validated.confidence,
        })
      );

      return validated;
    } catch (error: any) {
      console.error(
        JSON.stringify({
          service: "ai-service",
          event: "analysis_failed",
          traceId,
          error: error?.message,
          code: error?.code,
          status: error?.status,
        })
      );

      throw error;
    }
  }
}