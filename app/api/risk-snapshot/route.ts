import { NextResponse } from "next/server";

export const runtime = "nodejs";

const RULES = [
  {
    id: "hourly_payment",
    label: "Hourly payment",
    weight: 25,
    pattern: /\b(hourly|per hour|hourly rate|rate per hour|hours?\s+worked)\b/i,
    evidence:
      "Hourly pay suggests time-based control similar to employment, rather than outcome-based project fees."
  },
  {
    id: "full_time_expectation",
    label: "Full-time schedule",
    weight: 20,
    pattern:
      /\b(full[-\s]?time|40\s*hours?\s*(per|a)\s*week|standard working hours|core hours?)\b/i,
    evidence:
      "Fixed full-time hours indicate significant control over the worker's schedule, a classic employment signal."
  },
  {
    id: "exclusivity",
    label: "Exclusivity",
    weight: 20,
    pattern:
      /\b(exclusive(ly)?|exclusivity|may not (provide|perform) services to|shall not work for other (clients|companies)|non[-\s]?compete)\b/i,
    evidence:
      "Exclusivity and non-compete style clauses can create economic dependence similar to employment."
  },
  {
    id: "monthly_retainer",
    label: "Monthly retainer / salary-like pay",
    weight: 15,
    pattern:
      /\b(monthly (retainer|fee|payment|compensation)|per month|monthly salary)\b/i,
    evidence:
      "Fixed monthly fees resemble salary, especially if not tied to specific project deliverables."
  },
  {
    id: "required_meetings",
    label: "Required team meetings",
    weight: 10,
    pattern:
      /\b(team (meeting|meetings|standup|standups)|all-hands|weekly sync|mandatory meeting)\b/i,
    evidence:
      "Mandatory internal meetings can indicate integration into the client’s team structure."
  },
  {
    id: "mandatory_training",
    label: "Mandatory training",
    weight: 10,
    pattern:
      /\b(mandatory training|required training|onboarding program|orientation session)\b/i,
    evidence:
      "Mandatory training and onboarding are common for employees and can suggest employer-like control."
  },
  {
    id: "onsite_work",
    label: "Office / onsite requirement",
    weight: 15,
    pattern:
      /\b(on[-\s]?site|onsite|at the (company|client) (office|premises)|work from the office|in[-\s]?office)\b/i,
    evidence:
      "Requiring work from a specific office location is a strong indicator of employment-style control."
  },
  {
    id: "daily_reporting",
    label: "Daily reporting obligations",
    weight: 15,
    pattern:
      /\b(daily (report|reports|reporting|check[-\s]?ins?|status updates?)|end[-\s]?of[-\s]?day (summary|report))\b/i,
    evidence:
      "Daily reporting and check-ins suggest close, ongoing supervision similar to employment."
  },
  {
    id: "manager_title",
    label: "Employee-style title",
    weight: 10,
    pattern: /\b(manager|director|lead|head of)\b/i,
    evidence:
      "Using internal employee-style titles for a contractor can blur the classification boundary."
  }
];

const POSITIVE_SIGNALS = [
  {
    id: "independent_contractor_language",
    weight: -10,
    pattern: /\bindependent contractor\b/i,
    evidence:
      "Explicitly describing the relationship as 'independent contractor' is helpful, but it cannot override control-heavy terms."
  }
];

interface AnalysisResult {
  riskScore: number;
  riskLevel: "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";
  evidence: string[];
}

function analyzeClause(rawClause: unknown): AnalysisResult {
  const text = String(rawClause || "").trim();

  if (!text) {
    return {
      riskScore: 0,
      riskLevel: "LOW",
      evidence: []
    };
  }

  let score = 0;
  const evidence = [];

  for (const rule of RULES) {
    if (rule.pattern.test(text)) {
      score += rule.weight;
      evidence.push(`${rule.label}: ${rule.evidence}`);
    }
  }

  for (const signal of POSITIVE_SIGNALS) {
    if (signal.pattern.test(text)) {
      score += signal.weight;
      evidence.push(signal.evidence);
    }
  }

  if (score < 0) score = 0;
  if (score > 100) score = 100;

  let riskLevel: AnalysisResult["riskLevel"] = "LOW";
  if (score >= 75) {
    riskLevel = "CRITICAL";
  } else if (score >= 50) {
    riskLevel = "HIGH";
  } else if (score >= 25) {
    riskLevel = "MEDIUM";
  }

  return {
    riskScore: score,
    riskLevel,
    evidence
  };
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const clause = body?.clause;

    if (typeof clause !== "string" || clause.trim().length < 10) {
      return NextResponse.json(
        {
          error: "Please provide a clause of at least 10 characters.",
          riskScore: 0,
          riskLevel: "LOW",
          evidence: []
        },
        { status: 400 }
      );
    }

    const result = analyzeClause(clause);

    return NextResponse.json(result, { status: 200 });
  } catch (error) {
    console.error("Risk snapshot API error", error);
    return NextResponse.json(
      {
        error: "Unable to analyze clause at this time.",
        riskScore: 0,
        riskLevel: "LOW",
        evidence: []
      },
      { status: 500 }
    );
  }
}
