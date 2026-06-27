import { Request, Response } from "express";
import { AIService } from "./service";

const aiService = new AIService();

/**
 * Simple structured logger (no extra dependencies allowed)
 */
function log(event: string, data: any) {
  console.log(
    JSON.stringify({
      service: "ai-service",
      event,
      timestamp: new Date().toISOString(),
      ...data
    })
  );
}

/**
 * Generate simple trace ID
 */
function generateTraceId() {
  return `trace_${Date.now()}_${Math.floor(Math.random() * 10000)}`;
}

export class AIController {
  async analyze(req: Request, res: Response) {
    const traceId = generateTraceId();

    try {
      const { logs } = req.body;

      log("request_received", {
        traceId,
        logCount: logs?.length
      });

      /**
       * VALIDATION LAYER
       */
      if (!logs) {
        log("validation_failed", { traceId, reason: "logs_missing" });
        return res.status(400).json({ error: "logs is required" });
      }

      if (!Array.isArray(logs)) {
        log("validation_failed", { traceId, reason: "logs_not_array" });
        return res.status(400).json({ error: "logs must be an array" });
      }

      if (logs.length === 0) {
        log("validation_failed", { traceId, reason: "logs_empty" });
        return res.status(400).json({ error: "logs cannot be empty" });
      }

      const invalidType = logs.find((log: any) => typeof log !== "string");

      if (invalidType) {
        log("validation_failed", { traceId, reason: "invalid_log_type" });
        return res.status(400).json({ error: "all logs must be strings" });
      }

      log("validation_passed", { traceId });

      /**
       * AI PROCESS START
       */
      log("ai_analysis_started", { traceId });

      const result = await aiService.analyze(logs);

      log("ai_analysis_completed", {
        traceId,
        severity: result.severity,
        confidence: result.confidence
      });

      return res.json({
        traceId,
        result
      });

    } catch (error: any) {
      log("ai_analysis_failed", {
        traceId,
        error: error.message
      });

      return res.status(500).json({
        error: "AI analysis failed",
        traceId
      });
    }
  }
}