import PDFDocument from "pdfkit";
import fs from "fs";
import path from "path";
import { db, exerciseResponsesTable } from "@workspace/db";

const INDIGO = "#4F46E5";
const DARK = "#1a1f2e";
const MID = "#4a5568";
const LIGHT_BG = "#F5F5FF";
const AMBER_BG = "#FFFBEB";
const AMBER_BORDER = "#F59E0B";

const EXERCISES = [
  {
    number: 1,
    step: "Step 1",
    title: "Write Your GPT Purpose Statement",
    scenario:
      "You work at a small bakery. You receive 30+ WhatsApp inquiries daily about orders, pricing, and availability. You want to use a Project GPT to help manage responses.",
    fields: [
      { key: "purposeStatement",   label: "1. Your Purpose Statement" },
      { key: "primaryTask",        label: "2. Primary Task" },
      { key: "secondaryTasks",     label: "3. Secondary Tasks" },
      { key: "rewriteStatement",   label: "4. Rewrite Bad → Good Statement" },
    ],
  },
  {
    number: 2,
    step: "Step 2",
    title: "Craft a Role Identity for Your GPT",
    scenario:
      "You are a freelance resume writer. You help clients improve their CVs. You want a GPT that reviews resumes and suggests improvements.",
    fields: [
      { key: "roleStatement",       label: "1. Role Statement" },
      { key: "whyRoleMatters",      label: "2. Why Role Identity Matters" },
      { key: "weakRoleStatement",   label: "3a. Weak Role Statement" },
      { key: "strongRoleStatement", label: "3b. Strong Role Statement" },
      { key: "comparison",          label: "4. Comparison" },
    ],
  },
  {
    number: 3,
    step: "Steps 3 & 4",
    title: "Build Your Do / Don't List",
    scenario:
      "You run a travel agency and want a GPT that helps write personalized trip itineraries for clients based on a short brief.",
    fields: [
      { key: "shouldList",         label: "1. SHOULD List" },
      { key: "shouldNotList",      label: "2. SHOULD NOT List" },
      { key: "inputFormat",        label: "3. Input Format" },
      { key: "instructionSentence",label: "4. Instruction Sentence" },
    ],
  },
  {
    number: 4,
    step: "Step 5",
    title: "Design a Consistent Output Template",
    scenario:
      "You are a product manager who wants a GPT to help write user stories from feature requests submitted by the engineering team.",
    fields: [
      { key: "outputStructure",    label: "1. Output Structure" },
      { key: "formatType",         label: "2. Format Type & Why" },
      { key: "idealOutput",        label: "3. Ideal Output Sample" },
      { key: "badOutput",          label: "4. Bad Output Sample (and why it fails)" },
    ],
  },
];

const BLANK = "(no answer yet)";

function drawHRule(doc: PDFKit.PDFDocument, y: number, color = "#E2E8F0") {
  doc
    .save()
    .strokeColor(color)
    .lineWidth(0.5)
    .moveTo(50, y)
    .lineTo(545, y)
    .stroke()
    .restore();
}

async function generate() {
  // ── Fetch from DB ────────────────────────────────────────────────────────────
  const rows = await db.select().from(exerciseResponsesTable);

  function getAnswer(exerciseNumber: number, fieldKey: string): string {
    const row = rows.find(
      (r) => r.exerciseNumber === exerciseNumber && r.fieldKey === fieldKey
    );
    return row?.content?.trim() || BLANK;
  }

  // ── Build PDF ────────────────────────────────────────────────────────────────
  const doc = new PDFDocument({
    size: "A4",
    margins: { top: 50, bottom: 50, left: 50, right: 50 },
    info: {
      Title: "GPT Exercise Workbook — My Answers",
      Author: "GPT Builder Workbook",
      Subject: "Build Your Own GPT: From Idea to Intelligent Assistant",
    },
  });

  const outDir = path.resolve("../../attached_assets");
  if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });
  const outPath = path.join(outDir, "gpt-exercise-workbook-my-answers.pdf");
  const stream = fs.createWriteStream(outPath);
  doc.pipe(stream);

  const W = 495;

  // ── COVER ────────────────────────────────────────────────────────────────────
  doc.rect(0, 0, 595, 200).fill(INDIGO);
  doc
    .fillColor("#ffffff")
    .font("Helvetica-Bold")
    .fontSize(9)
    .text("LESSON 2  ·  TOPIC 1", 50, 60, { width: W, characterSpacing: 1.5 });
  doc.fontSize(28).text("Design Like a Pro", 50, 80, { width: W });
  doc
    .font("Helvetica")
    .fontSize(13)
    .fillColor("rgba(255,255,255,0.85)")
    .text(
      "Build Your Own GPT: From Idea to Intelligent Assistant",
      50, 120, { width: W }
    );
  doc
    .fillColor("rgba(255,255,255,0.65)")
    .font("Helvetica")
    .fontSize(10)
    .text("My Answers", 50, 148, { width: W });

  doc
    .fillColor(DARK)
    .font("Helvetica")
    .fontSize(11)
    .text(
      `Completed: ${new Date().toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}`,
      50, 220, { width: W, lineGap: 4 }
    );

  const summaryTop = 270;
  doc.rect(50, summaryTop, W, 110).fill(LIGHT_BG);
  doc
    .fillColor(INDIGO)
    .font("Helvetica-Bold")
    .fontSize(9)
    .text("EXERCISES IN THIS WORKBOOK", 65, summaryTop + 14, { characterSpacing: 1 });

  const items = [
    ["Exercise 1", "Step 1 — Define Purpose"],
    ["Exercise 2", "Step 2 — Define Role"],
    ["Exercise 3", "Steps 3 & 4 — Scope & Input"],
    ["Exercise 4", "Step 5 — Output Format"],
  ];
  items.forEach(([ex, label], i) => {
    const rowY = summaryTop + 34 + i * 20;
    doc.rect(65, rowY, 4, 12).fill(INDIGO);
    doc
      .fillColor(DARK)
      .font("Helvetica-Bold")
      .fontSize(10)
      .text(ex + "  ", 78, rowY, { continued: true });
    doc.font("Helvetica").fillColor(MID).text(label);
  });

  doc.addPage();

  // ── EXERCISES ────────────────────────────────────────────────────────────────
  for (const ex of EXERCISES) {
    if (doc.y > 100) {
      // leave a small gap, already on fresh page except first
    }

    // Header bar
    doc.rect(50, doc.y, W, 46).fill(INDIGO);
    doc
      .fillColor("#ffffff")
      .font("Helvetica-Bold")
      .fontSize(8)
      .text(
        `EXERCISE ${ex.number}  ·  ${ex.step.toUpperCase()}`,
        65, doc.y - 40, { characterSpacing: 1.2 }
      );
    doc.fontSize(16).text(ex.title, 65, doc.y - 24);
    doc.moveDown(0.5);

    // Scenario box
    const scenarioY = doc.y + 8;
    const scenarioH =
      doc.heightOfString(ex.scenario, { width: W - 30 }) + 36;
    doc.rect(50, scenarioY, W, scenarioH).fill(AMBER_BG);
    doc.rect(50, scenarioY, 3, scenarioH).fill(AMBER_BORDER);
    doc
      .fillColor("#92400E")
      .font("Helvetica-Bold")
      .fontSize(7.5)
      .text("REAL-WORLD SCENARIO", 62, scenarioY + 10, { characterSpacing: 1.2 });
    doc
      .fillColor("#78350F")
      .font("Helvetica")
      .fontSize(10)
      .text(ex.scenario, 62, scenarioY + 24, { width: W - 30, lineGap: 2 });
    doc.y = scenarioY + scenarioH + 14;

    // Fields with real answers
    for (const field of ex.fields) {
      if (doc.y > 680) doc.addPage();

      const answer = getAnswer(ex.number, field.key);
      const isBlank = answer === BLANK;

      doc
        .fillColor(DARK)
        .font("Helvetica-Bold")
        .fontSize(10)
        .text(field.label, 50);
      doc.moveDown(0.2);

      const contentY = doc.y;
      const contentH =
        Math.max(
          doc.heightOfString(answer, { width: W - 20, lineGap: 3 }),
          30
        ) + 20;

      doc.rect(50, contentY, W, contentH).fill(isBlank ? "#FAFAFA" : "#F8FAFC").stroke("#E2E8F0");
      doc
        .fillColor(isBlank ? "#CBD5E1" : MID)
        .font(isBlank ? "Helvetica-Oblique" : "Helvetica")
        .fontSize(9.5)
        .text(answer, 60, contentY + 10, { width: W - 20, lineGap: 3 });
      doc.y = contentY + contentH + 10;
      doc.moveDown(0.25);
    }

    // Divider before next exercise
    if (ex.number < EXERCISES.length) {
      if (doc.y > 680) {
        doc.addPage();
      } else {
        doc.moveDown(0.5);
        drawHRule(doc, doc.y);
        doc.addPage();
      }
    }
  }

  // ── BACK PAGE ────────────────────────────────────────────────────────────────
  doc.addPage();
  doc.rect(0, 0, 595, 842).fill(INDIGO);
  doc
    .fillColor("#ffffff")
    .font("Helvetica-Bold")
    .fontSize(22)
    .text("You've completed\nLesson 2.", 50, 260, { width: W });
  doc
    .font("Helvetica")
    .fontSize(13)
    .fillColor("rgba(255,255,255,0.8)")
    .text(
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
