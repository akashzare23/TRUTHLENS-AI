export async function analyzeClaimWithAI(text: string) {
  const apiKey = process.env.OPENAI_API_KEY;
  const lower = text.toLowerCase();

  const prompt = `
You are an AI misinformation risk analysis assistant.

Analyze the following claim and return ONLY valid JSON with these fields:
- organization
- topic
- amount
- main_claim
- clickbait_level
- emotional_manipulation
- source_reliability
- red_flags (array)
- suspicion_score (0-100)
- explanation
- marathi_summary

Claim:
"""${text}"""
`;

  let parsed: any = {};

  try {
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "gpt-4.1-mini",
        messages: [{ role: "user", content: prompt }],
        temperature: 0.2,
      }),
    });

    const data = await response.json();
    const content = data.choices?.[0]?.message?.content || "{}";
    parsed = JSON.parse(content);
  } catch (error) {
    parsed = {};
  }

  // --- Manual Smart Detection ---
  let detectedOrganization = "Unknown";
  let detectedTopic = "Unknown";
  let detectedAmount = "Unknown";

  if (lower.includes("iit bombay")) {
    detectedOrganization = "IIT Bombay";
  } else if (lower.includes("vit pune")) {
    detectedOrganization = "VIT Pune";
  } else if (lower.includes("indian oil") || lower.includes("lpg") || lower.includes("gas cylinder")) {
    detectedOrganization = "Indian Oil";
  } else if (lower.includes("army") || lower.includes("war") || lower.includes("missile")) {
    detectedOrganization = "Ministry of Defence";
  }

  if (lower.includes("scholarship")) {
    detectedTopic = "Scholarship";
  } else if (lower.includes("exam")) {
    detectedTopic = "Exam";
  } else if (lower.includes("admission")) {
    detectedTopic = "Admission";
  } else if (lower.includes("lpg") || lower.includes("gas") || lower.includes("subsidy")) {
    detectedTopic = "LPG / Gas Update";
  } else if (lower.includes("war") || lower.includes("attack") || lower.includes("missile")) {
    detectedTopic = "War / National Security";
  }

  const amountMatch = text.match(/₹?\s?\d+(\.\d+)?\s?(crore|lakh|cr|rs|rupees)?/i);
  if (amountMatch) {
    detectedAmount = amountMatch[0];
  }

  return {
    organization: parsed.organization || detectedOrganization,
    topic: parsed.topic || detectedTopic,
    amount: parsed.amount || detectedAmount,
    main_claim: parsed.main_claim || text,
    clickbait_level: parsed.clickbait_level || "Medium",
    emotional_manipulation: parsed.emotional_manipulation || "Medium",
    source_reliability: parsed.source_reliability || "Unknown",
    red_flags: parsed.red_flags || ["No major red flags found"],
    suspicion_score: parsed.suspicion_score || 50,
    explanation:
      parsed.explanation ||
      "This claim could not be fully verified. Please check official sources before trusting or sharing it.",
    marathi_summary:
      parsed.marathi_summary ||
      "हा दावा पूर्णपणे पडताळला जाऊ शकला नाही. कृपया ही माहिती विश्वास ठेवण्यापूर्वी किंवा शेअर करण्यापूर्वी अधिकृत स्रोत तपासा.",
  };
}