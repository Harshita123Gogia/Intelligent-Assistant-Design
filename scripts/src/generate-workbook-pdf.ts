import PDFDocument from "pdfkit";
import fs from "fs";
import path from "path";

const INDIGO = "#4F46E5";
const DARK = "#1a1f2e";
const MID = "#4a5568";
const LIGHT_BG = "#F5F5FF";
const AMBER_BG = "#FFFBEB";
const AMBER_BORDER = "#F59E0B";
const GREEN_BG = "#F0FDF4";
const RED_BG = "#FFF5F5";

const EXERCISES = [
  {
    number: 1,
    step: "Step 1",
    title: "Write Your GPT Purpose Statement",
    scenario:
      "You work at a small bakery. You receive 30+ WhatsApp inquiries daily about orders, pricing, and availability. You want to use a Project GPT to help manage responses.",
    instructions: [
      "Write a one-sentence purpose statement using the formula: 'This Project GPT helps me with ___ by doing ___.'",
      "Identify exactly one primary task your GPT will do.",
      "List up to 3 secondary tasks (optional).",
      "Rewrite any 'bad' purpose statement into a 'good' one.",
    ],
    fields: [
      {
        label: "1. Your Purpose Statement",
        content:
          "This Project GPT helps me with bakery customer inquiries by drafting accurate, friendly WhatsApp replies about orders, pricing, and availability.",
      },
      {
        label: "2. Primary Task",
        content:
          "Draft WhatsApp reply messages for incoming customer questions about cake orders, pricing, availability, and delivery timelines.",
      },
      {
        label: "3. Secondary Tasks",
        content:
          "1. Suggest polite follow-up questions when a customer's inquiry is vague or missing key details.\n2. Provide a standard 'we'll get back to you' response when the bakery is closed or unavailable.\n3. Flag inquiries that require a human decision (e.g., custom cake design or bulk orders).",
      },
      {
        label: "4. Rewrite Bad → Good Statement",
        content:
          "Bad: \"My GPT helps my business.\"\n\nWhy it's bad: No specific task, no scope, impossible to know what's in or out.\n\nGood: \"This Project GPT helps me with my bakery by drafting WhatsApp replies to customer inquiries about order availability, pricing, and delivery — so I spend less than 2 minutes responding to each message.\"",
      },
    ],
    example: {
      good: "\"This Project GPT helps me with bakery customer inquiries by drafting accurate, friendly WhatsApp replies about orders and pricing.\" — Specific task, clear output, instantly tells you what's in or out of scope.",
      bad: "\"My GPT helps my business.\" — Too vague: no specific task, no defined scope, no way to tell what's in or out.",
    },
  },
  {
    number: 2,
    step: "Step 2",
    title: "Craft a Role Identity for Your GPT",
    scenario:
      "You are a freelance resume writer. You help clients improve their CVs. You want a GPT that reviews resumes and suggests improvements.",
    instructions: [
      "Write a role statement using: 'You are a [role] with [experience] who specializes in [area].'",
      "Explain in 2–3 sentences why this role identity matters for output quality.",
      "Write one 'weak' role statement and one 'strong' role statement, then compare them.",
    ],
    fields: [
      {
        label: "1. Role Statement",
        content:
          "You are a professional resume consultant with 15 years of experience in tech hiring who specializes in transforming generic CVs into achievement-focused documents for software engineers and product managers.",
      },
      {
        label: "2. Why Role Identity Matters",
        content:
          "Role identity gives the GPT a decision-making lens that filters every suggestion it makes. Without a defined role, the GPT produces generic advice. With a specific role — 15 years in tech hiring — the GPT knows to prioritize quantified achievements over job duties, tailor language to what technical hiring managers scan for, and flag sections that would hurt a candidate in a competitive pipeline.",
      },
      {
        label: "3a. Weak Role Statement",
        content:
          "You are a helpful assistant that reviews documents and gives feedback.",
      },
      {
        label: "3b. Strong Role Statement",
        content:
          "You are a professional resume consultant with 15 years of experience reviewing CVs for top-tier tech companies. You specialize in rewriting generic, duty-focused CVs into concise, achievement-driven documents tailored for software engineers applying to FAANG-level roles.",
      },
      {
        label: "4. Comparison",
        content:
          "Weak: produces vague feedback like 'this section could be clearer.' No lens for what a tech hiring manager cares about.\n\nStrong: produces targeted expert feedback: 'Replace \"Responsible for maintaining the codebase\" with \"Reduced bug backlog by 40% in Q2 by introducing a weekly code review process.\"' It knows the industry, audience, and stakes.",
      },
    ],
    example: {
      good: "\"You are a professional resume consultant with 15 years of experience in tech hiring who specializes in transforming generic CVs into achievement-focused documents for software engineers.\"",
      bad: "\"You are a helpful assistant.\" — No expertise, no specialization, no decision-making lens.",
    },
  },
  {
    number: 3,
    step: "Steps 3 & 4",
    title: "Build Your Do / Don't List",
    scenario:
      "You run a travel agency and want a GPT that helps write personalized trip itineraries for clients based on a short brief.",
    instructions: [
      "Create a SHOULD list with at least 5 items.",
      "Create a SHOULD NOT list with at least 5 items.",
      "Define the exact input format users will use.",
      "Write the instruction sentence: 'When the user gives input, always treat it as ___.'",
    ],
    fields: [
      {
        label: "1. SHOULD List",
        content:
          "1. Ask for destination, budget, travel dates, and traveler count before generating any itinerary.\n2. Organize every itinerary by day with morning, afternoon, and evening slots.\n3. Suggest real categories of activities appropriate to the destination.\n4. Adapt tone and activity intensity to the type of traveler.\n5. Request clarification if the brief is ambiguous or missing key information.\n6. Include a brief packing tip or logistical note at the end of each day.\n7. Flag if the budget seems unrealistic for the destination.",
      },
      {
        label: "2. SHOULD NOT List",
        content:
          "1. Never invent specific hotel names, restaurant names, or tour operator names.\n2. Never assume dietary preferences unless explicitly stated.\n3. Never recommend activities without knowing the budget first.\n4. Never generate a full itinerary if destination, dates, or traveler count are missing.\n5. Never include specific prices — they change too frequently.\n6. Never assume the traveler has a car unless stated.\n7. Never add activities requiring physical fitness unless the traveler type suggests it.",
      },
      {
        label: "3. Input Format",
        content:
          "Users paste a structured brief:\n\nDestination: [city or country]\nTravel dates: [start] to [end]\nNumber of travelers: [number and relationship]\nBudget (total or per day): [amount and currency]\nInterests: [list 3–5 interests]\nSpecial requirements: [dietary, mobility, or 'none']",
      },
      {
        label: "4. Instruction Sentence",
        content:
          "When the user gives input, always treat it as a confirmed client brief and generate a day-by-day itinerary structured around the stated interests, budget, and traveler profile — without inventing specific venue names or adding assumptions not present in the brief.",
      },
    ],
    example: {
      good: "SHOULD: Ask for destination, budget, travel dates. Organize by day. SHOULD NOT: Never invent hotel names. Never assume dietary preferences. Input: 'User pastes: Destination / Budget / Dates / Interests.'",
      bad: "A vague list like 'help the user plan a trip' with no structure, no restrictions, and no input format.",
    },
  },
  {
    number: 4,
    step: "Step 5",
    title: "Design a Consistent Output Template",
    scenario:
      "You are a product manager who wants a GPT to help write user stories from feature requests submitted by the engineering team.",
    instructions: [
      "Define the exact output structure your GPT should always use.",
      "Choose your format type: bullets, numbered steps, table, headings, or JSON.",
      "Write a sample 'ideal output' for one feature request.",
      "Identify what would make an output 'bad' — and write that version too.",
    ],
    fields: [
      {
        label: "1. Output Structure",
        content:
          "Every output must follow this exact structure:\n\n1. USER STORY — 'As a [user], I want to [action] so that [benefit].'\n2. ACCEPTANCE CRITERIA — A bullet list of specific, testable conditions.\n3. EDGE CASES — Scenarios that could break the feature or require special handling.\n4. PRIORITY — High / Medium / Low with a one-sentence justification.",
      },
      {
        label: "2. Format Type & Why",
        content:
          "Numbered headings with bullets under each section — because user stories require a fixed sequence. Numbered headings make it easy to scan, reference in meetings, and paste directly into Jira or Linear.",
      },
      {
        label: "3. Ideal Output Sample",
        content:
          "Feature: Allow users to reset their password via email\n\n1. USER STORY\nAs a registered user, I want to reset my password through a link sent to my email so that I can regain access if I forget my credentials.\n\n2. ACCEPTANCE CRITERIA\n• 'Forgot password' link is visible on the login screen\n• Reset link is sent within 60 seconds\n• Link expires after 24 hours\n• New password cannot match current password\n\n3. EDGE CASES\n• Unregistered email — show generic message\n• Expired link — offer option to request a new one\n• Same password reuse — show inline error\n\n4. PRIORITY\nHigh — password recovery is critical for user trust and retention.",
      },
      {
        label: "4. Bad Output Sample (and why it fails)",
        content:
          "Bad: \"The user wants to reset their password. Add a forgot password button somewhere. Send them an email. Maybe make the link expire for security. Probably high priority.\"\n\nWhy it's bad: No structure, no user story formula, no testable acceptance criteria, no edge cases, hedging language ('maybe', 'probably', 'somewhere') that makes it impossible to spec.",
      },
    ],
    example: {
      good: "1. User story (As a... I want... So that...) 2. Acceptance criteria (bullet list) 3. Edge cases 4. Priority (High/Medium/Low).",
      bad: "A wall of text with no structure, missing acceptance criteria, or invented technical details.",
    },
  },
];

function drawHRule(doc: PDFKit.PDFDocument, y: number, color = "#E2E8F0") {
  doc.save().strokeColor(color).lineWidth(0.5).moveTo(50, y).lineTo(545, y).stroke().restore();
}

function wrapText(doc: PDFKit.PDFDocument, text: string, x: number, y: number, width: number, opts: PDFKit.Mixins.TextOptions = {}): number {
  const height = doc.heightOfString(text, { width, ...opts });
  doc.text(text, x, y, { width, ...opts });
  return y + height;
}

async function generate() {
  const doc = new PDFDocument({
    size: "A4",
    margins: { top: 50, bottom: 50, left: 50, right: 50 },
    info: {
      Title: "GPT Exercise Workbook — Lesson 2: Design Like a Pro",
      Author: "GPT Builder Workbook",
      Subject: "Build Your Own GPT: From Idea to Intelligent Assistant",
    },
  });

  const outDir = path.resolve("../../attached_assets");
  if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });
  const outPath = path.join(outDir, "gpt-exercise-workbook-answers.pdf");
  const stream = fs.createWriteStream(outPath);
  doc.pipe(stream);

  const W = 495; // usable width (595 - 50 - 50)

  // ── COVER PAGE ──────────────────────────────────────────────────────────────
  doc.rect(0, 0, 595, 200).fill(INDIGO);
  doc.fillColor("#ffffff").font("Helvetica-Bold").fontSize(9).text("LESSON 2  ·  TOPIC 1", 50, 60, { width: W, characterSpacing: 1.5 });
  doc.fontSize(28).text("Design Like a Pro", 50, 80, { width: W });
  doc.font("Helvetica").fontSize(13).fillColor("rgba(255,255,255,0.85)").text("Build Your Own GPT: From Idea to Intelligent Assistant", 50, 120, { width: W });

  doc.fillColor(DARK).font("Helvetica").fontSize(11).text(
    "This workbook walks through all four framework steps with real-world scenarios, model answers, and good vs. bad comparisons. Use it as a reference when building your own GPT.",
    50, 220, { width: W, lineGap: 4 }
  );

  const summaryTop = 300;
  doc.rect(50, summaryTop, W, 120).fill(LIGHT_BG).stroke(LIGHT_BG);
  doc.fillColor(INDIGO).font("Helvetica-Bold").fontSize(9).text("EXERCISES COVERED", 65, summaryTop + 14, { characterSpacing: 1 });

  const items = [
    ["Exercise 1", "Step 1 — Define Purpose"],
    ["Exercise 2", "Step 2 — Define Role"],
    ["Exercise 3", "Steps 3 & 4 — Scope & Input"],
    ["Exercise 4", "Step 5 — Output Format"],
  ];
  items.forEach(([ex, label], i) => {
    const rowY = summaryTop + 34 + i * 22;
    doc.rect(65, rowY - 2, 5, 14).fill(INDIGO);
    doc.fillColor(DARK).font("Helvetica-Bold").fontSize(10).text(ex + "  ", 78, rowY, { continued: true });
    doc.font("Helvetica").fillColor(MID).text(label);
  });

  doc.addPage();

  // ── EXERCISES ───────────────────────────────────────────────────────────────
  for (const ex of EXERCISES) {
    // Exercise header bar
    doc.rect(50, doc.y, W, 46).fill(INDIGO);
    doc.fillColor("#ffffff").font("Helvetica-Bold").fontSize(8).text(
      `EXERCISE ${ex.number}  ·  ${ex.step.toUpperCase()}`,
      65, doc.y - 40, { characterSpacing: 1.2 }
    );
    doc.fontSize(16).text(ex.title, 65, doc.y - 24);

    doc.moveDown(0.5);

    // Scenario box
    const scenarioY = doc.y + 8;
    const scenarioText = "REAL-WORLD SCENARIO\n" + ex.scenario;
    const scenarioH = doc.heightOfString(ex.scenario, { width: W - 30 }) + 36;
    doc.rect(50, scenarioY, W, scenarioH).fill(AMBER_BG);
    doc.rect(50, scenarioY, 3, scenarioH).fill(AMBER_BORDER);
    doc.fillColor("#92400E").font("Helvetica-Bold").fontSize(7.5).text("REAL-WORLD SCENARIO", 62, scenarioY + 10, { characterSpacing: 1.2 });
    doc.fillColor("#78350F").font("Helvetica").fontSize(10).text(ex.scenario, 62, scenarioY + 24, { width: W - 30, lineGap: 2 });
    doc.y = scenarioY + scenarioH + 10;

    // Instructions
    doc.fillColor(DARK).font("Helvetica-Bold").fontSize(10).text("Instructions", 50);
    doc.moveDown(0.2);
    ex.instructions.forEach((inst, i) => {
      doc.font("Helvetica-Bold").fillColor(INDIGO).fontSize(9).text(`${i + 1}.  `, 50, doc.y, { continued: true, width: 20 });
      doc.font("Helvetica").fillColor(MID).text(inst, { width: W - 20, lineGap: 2 });
      doc.moveDown(0.15);
    });
    doc.moveDown(0.4);

    // Fields
    for (const field of ex.fields) {
      // Check page space
      if (doc.y > 680) doc.addPage();

      doc.fillColor(DARK).font("Helvetica-Bold").fontSize(10).text(field.label, 50);
      doc.moveDown(0.2);

      const contentY = doc.y;
      const contentH = doc.heightOfString(field.content, { width: W - 20, lineGap: 3 }) + 20;
      doc.rect(50, contentY, W, contentH).fill("#F8FAFC").stroke("#E2E8F0");
      doc.fillColor(MID).font("Helvetica").fontSize(9.5).text(field.content, 60, contentY + 10, { width: W - 20, lineGap: 3 });
      doc.y = contentY + contentH + 10;
      doc.moveDown(0.3);
    }

    // Good vs Bad
    if (doc.y > 600) doc.addPage();
    doc.moveDown(0.3);
    drawHRule(doc, doc.y);
    doc.moveDown(0.4);

    doc.fillColor(DARK).font("Helvetica-Bold").fontSize(9).text("GOOD vs. BAD", 50, doc.y, { characterSpacing: 0.8 });
    doc.moveDown(0.4);

    const colW = (W - 12) / 2;
    const goodY = doc.y;
    const goodH = doc.heightOfString(ex.example.good, { width: colW - 20, lineGap: 2 }) + 28;
    const badH = doc.heightOfString(ex.example.bad, { width: colW - 20, lineGap: 2 }) + 28;
    const boxH = Math.max(goodH, badH);

    doc.rect(50, goodY, colW, boxH).fill(GREEN_BG).stroke("#BBF7D0");
    doc.fillColor("#15803D").font("Helvetica-Bold").fontSize(7.5).text("GOOD", 60, goodY + 10, { characterSpacing: 1 });
    doc.font("Helvetica").fontSize(9).text(ex.example.good, 60, goodY + 24, { width: colW - 20, lineGap: 2 });

    const badX = 50 + colW + 12;
    doc.rect(badX, goodY, colW, boxH).fill(RED_BG).stroke("#FECACA");
    doc.fillColor("#DC2626").font("Helvetica-Bold").fontSize(7.5).text("BAD", badX + 10, goodY + 10, { characterSpacing: 1 });
    doc.fillColor("#7F1D1D").font("Helvetica").fontSize(9).text(ex.example.bad, badX + 10, goodY + 24, { width: colW - 20, lineGap: 2 });

    doc.y = goodY + boxH + 20;

    // Add new page before next exercise
    if (ex.number < EXERCISES.length) doc.addPage();
  }

  // ── BACK PAGE ────────────────────────────────────────────────────────────────
  doc.addPage();
  doc.rect(0, 0, 595, 842).fill(INDIGO);
  doc.fillColor("#ffffff").font("Helvetica-Bold").fontSize(22).text("You've completed\nLesson 2.", 50, 260, { width: W });
  doc.font("Helvetica").fontSize(13).fillColor("rgba(255,255,255,0.8)").text(
    "Your GPT framework now has a defined purpose, a clear role identity, a scoped Do/Don't list, and a consistent output template.\n\nYou're ready to build.",
    50, 330, { width: W, lineGap: 5 }
  );

  doc.end();

  await new Promise<void>((resolve, reject) => {
    stream.on("finish", resolve);
    stream.on("error", reject);
  });

  console.log("PDF written to:", outPath);
}

generate().catch((err) => {
  console.error(err);
  process.exit(1);
});
