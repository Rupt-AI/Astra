export type Severity =
  | "low"
  | "medium"
  | "high"
  | "critical";

export interface Incident {
  id: string;
  title: string;
  description: string;
  logs: string[];
  source: string;
  severity?: Severity;
  createdAt: string;
}

export interface AIAnalysis {
  observation: string;
  system: string;
  root_cause: string;
  severity: Severity;
  decision: string;
  tool_action: string;
  fix: string;
  prevention: string;
  confidence: number;
}

export interface MemoryRecord {
  id: string;
  incidentId: string;
  rootCause: string;
  resolution: string;
  severity: Severity;
  pattern: string;
  createdAt: string;
}

export interface SimilarIncident {
  incidentId: string;
  similarityScore: number;
  rootCause: string;
  resolution: string;
}

export interface PatternDetection {
  pattern: string;
  frequency: number;
  severity: Severity;
}

export interface MemoryLookupResponse {
  similarIncidents: SimilarIncident[];
  detectedPatterns: PatternDetection[];
}

export interface AutopilotAction {
  step: number;
  action: string;
  status: "pending" | "running" | "completed" | "failed";
  message: string;
  timestamp: string;
}

export interface AutopilotResult {
  incidentId: string;
  status: "resolved" | "partial" | "failed";
  actions: AutopilotAction[];
  resolutionSummary: string;
}

export interface AuditRecord {
  id: string;
  incidentId: string;
  aiReasoning: AIAnalysis;
  autopilotResult?: AutopilotResult;
  finalResolution: string;
  createdAt: string;
}

export interface BusinessImpact {
  estimatedDowntimeAvoidedMinutes: number;
  severityImpact: string;
  recoveryTimeImprovement: string;
}

export interface IncidentResponse {
  incident: Incident;
  memory?: MemoryLookupResponse;
  analysis?: AIAnalysis;
  autopilot?: AutopilotResult;
  auditId?: string;
  businessImpact?: BusinessImpact;
}

export interface DemoIncident {
  id: string;
  name: string;
  logs: string[];
}

export const DEMO_INCIDENTS: DemoIncident[] = [
  {
    id: "demo-1",
    name: "CrashLoopBackOff",
    logs: [
      "Pod restarted 12 times",
      "Environment variable DATABASE_URL missing",
      "Container exited with code 1"
    ]
  },
  {
    id: "demo-2",
    name: "CI/CD Pipeline Failure",
    logs: [
      "Build failed",
      "Dependency version conflict detected",
      "Deployment blocked"
    ]
  },
  {
    id: "demo-3",
    name: "CPU Spike Incident",
    logs: [
      "CPU usage exceeded 95%",
      "Response latency increased",
      "Pod autoscaling triggered"
    ]
  }
];