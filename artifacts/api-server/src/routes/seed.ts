import { Router } from "express";
import { db, exerciseResponsesTable } from "@workspace/db";
import { eq, and } from "drizzle-orm";

const router = Router();

const EXAMPLE_ANSWERS: Array<{ exerciseNumber: number; fieldKey: string; content: string }> = [
  // Exercise 1 — Define Purpose (Bakery WhatsApp scenario)
  {
    exerciseNumber: 1,
    fieldKey: "purpose_statement",
    content:
      "This Project GPT helps me with bakery customer inquiries by drafting accurate, friendly WhatsApp replies about orders, pricing, and availability.",
  },
  {
    exerciseNumber: 1,
    fieldKey: "primary_task",
    content:
      "Draft WhatsApp reply messages for incoming customer questions about cake orders, pricing, availability, and delivery timelines.",
  },
  {
    exerciseNumber: 1,
    fieldKey: "secondary_tasks",
    content:
      "1. Suggest polite follow-up questions when a customer's inquiry is vague or missing key details.\n2. Provide a standard \"we'll get back to you\" response when the bakery is closed or unavailable.\n3. Help flag inquiries that require a human decision (e.g., custom cake design requests or bulk orders over a certain size).",
  },
  {
    exerciseNumber: 1,
    fieldKey: "rewrite_bad_statement",
    content:
      'Bad statement: "My GPT helps my business."\n\nWhy it\'s bad: It gives no specific task, no defined scope, and no way to tell what\'s in or out. It could mean anything from marketing to accounting.\n\nGood rewrite: "This Project GPT helps me with my bakery by drafting WhatsApp replies to customer inquiries about order availability, pricing, and delivery — so I spend less than 2 minutes responding to each message."',
  },

  // Exercise 2 — Define Role (Resume writer scenario)
  {
    exerciseNumber: 2,
    fieldKey: "role_statement",
    content:
      "You are a professional resume consultant with 15 years of experience in tech hiring who specializes in transforming generic CVs into achievement-focused documents for software engineers and product managers.",
  },
  {
    exerciseNumber: 2,
    fieldKey: "why_role_matters",
    content:
      "Role identity gives the GPT a decision-making lens that filters every suggestion it makes. Without a defined role, the GPT produces generic advice that could apply to any industry or career level. With a specific role — 15 years in tech hiring — the GPT knows to prioritize quantified achievements over job duties, tailor language to what technical hiring managers scan for, and flag sections that would hurt a candidate in a competitive software engineering pipeline.",
  },
  {
    exerciseNumber: 2,
    fieldKey: "weak_role_statement",
    content: "You are a helpful assistant that reviews documents and gives feedback.",
  },
  {
    exerciseNumber: 2,
    fieldKey: "strong_role_statement",
    content:
      "You are a professional resume consultant with 15 years of experience reviewing CVs for top-tier tech companies. You specialize in rewriting generic, duty-focused CVs into concise, achievement-driven documents tailored for software engineers applying to FAANG-level roles.",
  },
  {
    exerciseNumber: 2,
    fieldKey: "comparison",
    content:
      "The weak statement produces vague, surface-level feedback like \"this section could be clearer\" or \"add more detail here.\" It has no lens for what a tech hiring manager actually cares about.\n\nThe strong statement produces targeted, expert feedback: \"Replace 'Responsible for maintaining the codebase' with 'Reduced bug backlog by 40% in Q2 by introducing a weekly code review process.'\" It knows the industry, the audience, and the stakes — so every suggestion moves the candidate forward.",
  },

  // Exercise 3 — Scope & Input (Travel agency scenario)
  {
    exerciseNumber: 3,
    fieldKey: "should_list",
    content:
      "1. Ask for destination, budget, travel dates, and traveler count before generating any itinerary.\n2. Organize every itinerary by day (Day 1, Day 2, etc.) with morning, afternoon, and evening slots.\n3. Suggest real categories of activities — cultural, outdoor, dining, relaxation — appropriate to the destination.\n4. Adapt tone and activity intensity to the type of traveler (family, solo, couple, group).\n5. Request clarification if the brief is ambiguous or missing key information.\n6. Include a brief packing tip or logistical note at the end of each day where relevant.\n7. Flag if the budget seems unrealistic for the destination and suggest adjustments.",
  },
  {
    exerciseNumber: 3,
    fieldKey: "should_not_list",
    content:
      "1. Never invent specific hotel names, restaurant names, or tour operator names — recommend categories only.\n2. Never assume dietary preferences unless explicitly stated in the brief.\n3. Never recommend activities without knowing the budget first.\n4. Never generate a full itinerary if destination, dates, or traveler count are missing.\n5. Never include specific prices — they change too frequently and would mislead clients.\n6. Never assume the traveler has a car or specific transport unless stated.\n7. Never add activities that require physical fitness unless the traveler type suggests it.",
  },
  {
    exerciseNumber: 3,
    fieldKey: "input_format",
    content:
      "Users paste a structured brief using this template:\n\nDestination: [city or country]\nTravel dates: [start date] to [end date]\nNumber of travelers: [number and relationship — e.g., 2 adults, 1 child age 8]\nBudget (total or per day): [amount and currency]\nInterests: [list 3–5 interests or activity types]\nSpecial requirements: [dietary, mobility, or other needs — or write \"none\"]\n\nExample:\nDestination: Lisbon, Portugal\nTravel dates: July 14–18\nNumber of travelers: 2 adults\nBudget: €150/day total\nInterests: History, seafood, walking tours, local markets\nSpecial requirements: None",
  },
  {
    exerciseNumber: 3,
    fieldKey: "instruction_sentence",
    content:
      'When the user gives input, always treat it as a confirmed client brief and generate a day-by-day itinerary structured around the stated interests, budget, and traveler profile — without inventing specific venue names or adding assumptions not present in the brief.',
  },

  // Exercise 4 — Output Format (Product manager scenario)
  {
    exerciseNumber: 4,
    fieldKey: "output_structure",
    content:
      "Every output must follow this exact structure:\n\n1. USER STORY\n   Format: \"As a [type of user], I want to [action] so that [benefit].\"\n\n2. ACCEPTANCE CRITERIA\n   A bullet list of specific, testable conditions that must be true for the story to be complete.\n\n3. EDGE CASES\n   A short bullet list of scenarios that could break the feature or require special handling.\n\n4. PRIORITY\n   One of: High / Medium / Low — with a one-sentence justification.\n\nDo not deviate from this structure. Do not add sections. Do not omit sections.",
  },
  {
    exerciseNumber: 4,
    fieldKey: "format_type",
    content:
      "I chose a numbered headings format (with bullets under each section) because user stories require a fixed sequence — the story must come before the criteria, and criteria before edge cases. Numbered headings make it easy to scan, reference in meetings, and paste directly into a project management tool like Jira or Linear.",
  },
  {
    exerciseNumber: 4,
    fieldKey: "ideal_output_sample",
    content:
      "Feature request: Allow users to reset their password via email\n\n---\n\n1. USER STORY\nAs a registered user, I want to reset my password through a link sent to my email so that I can regain access to my account if I forget my credentials.\n\n2. ACCEPTANCE CRITERIA\n• A \"Forgot password\" link is visible on the login screen\n• Clicking the link opens a form where the user enters their registered email address\n• A reset link is sent within 60 seconds of submission\n• The reset link expires after 24 hours\n• The user is required to enter and confirm a new password before saving\n• The new password cannot be identical to the current password\n• A success confirmation message is shown after the password is changed\n\n3. EDGE CASES\n• User enters an email address that is not registered — show a generic message (do not confirm or deny account existence)\n• User clicks the reset link after it has expired — show an expiration message with an option to request a new link\n• User attempts to reuse their current password — show an inline error message\n• Multiple reset links are requested in quick succession — only the most recent link should be valid\n\n4. PRIORITY\nHigh — password recovery is a critical trust and retention feature; blocking login permanently risks user churn.",
  },
  {
    exerciseNumber: 4,
    fieldKey: "bad_output_sample",
    content:
      'Bad output:\n"The user wants to reset their password. Someone should add a forgot password button somewhere on the login page. It should send them an email. Maybe also make sure the link doesn\'t work forever for security reasons. This seems pretty important so probably high priority."\n\nWhat makes it bad:\n• No structured format — just a paragraph of vague notes\n• Missing a proper user story with the As a / I want / So that formula\n• No acceptance criteria — no way to know when the feature is "done"\n• No edge cases considered — this feature has at least 4 critical edge cases\n• Priority stated without justification\n• Uses hedging language ("maybe", "somewhere", "seems") that introduces ambiguity into a spec that needs to be precise',
  },
];

router.post("/", async (req, res) => {
  const results: typeof exerciseResponsesTable.$inferSelect[] = [];

  for (const answer of EXAMPLE_ANSWERS) {
    // Check if a response already exists for this field
    const existing = await db
      .select()
      .from(exerciseResponsesTable)
      .where(
        and(
          eq(exerciseResponsesTable.exerciseNumber, answer.exerciseNumber),
          eq(exerciseResponsesTable.fieldKey, answer.fieldKey)
        )
      )
      .limit(1);

    if (existing.length > 0) {
      // Update the existing entry
      const [updated] = await db
        .update(exerciseResponsesTable)
        .set({ content: answer.content, updatedAt: new Date() })
        .where(eq(exerciseResponsesTable.id, existing[0].id))
        .returning();
      results.push(updated);
    } else {
      // Insert new entry
      const [created] = await db
        .insert(exerciseResponsesTable)
        .values(answer)
        .returning();
      results.push(created);
    }
  }

  res.json({ seeded: results.length, responses: results });
});

export default router;
