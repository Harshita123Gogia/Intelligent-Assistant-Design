import { Router } from "express";
import { db, exerciseResponsesTable } from "@workspace/db";

const router = Router();

const EXERCISE_FIELDS: Record<number, { title: string; fields: string[] }> = {
  1: {
    title: "Define Purpose",
    fields: ["purpose_statement", "primary_task", "secondary_tasks", "rewrite_bad_statement"],
  },
  2: {
    title: "Define Role",
    fields: ["role_statement", "why_role_matters", "weak_role_statement", "strong_role_statement", "comparison"],
  },
  3: {
    title: "Scope & Input",
    fields: ["should_list", "should_not_list", "input_format", "instruction_sentence"],
  },
  4: {
    title: "Output Format",
    fields: ["output_structure", "format_type", "ideal_output_sample", "bad_output_sample"],
  },
};

router.get("/", async (req, res) => {
  const responses = await db.select().from(exerciseResponsesTable);
  const savedKeys = new Map<string, boolean>();
  for (const r of responses) {
    if (r.content.trim()) {
      savedKeys.set(`${r.exerciseNumber}:${r.fieldKey}`, true);
    }
  }

  let totalFields = 0;
  let completedFields = 0;
  const byExercise = Object.entries(EXERCISE_FIELDS).map(([numStr, info]) => {
    const exerciseNumber = Number(numStr);
    const fields = info.fields;
    const completed = fields.filter((f) => savedKeys.has(`${exerciseNumber}:${f}`)).length;
    totalFields += fields.length;
    completedFields += completed;
    return {
      exerciseNumber,
      title: info.title,
      completedFields: completed,
      totalFields: fields.length,
    };
  });

  res.json({
    totalFields,
    completedFields,
    completionPercent: totalFields > 0 ? Math.round((completedFields / totalFields) * 100) : 0,
    byExercise,
  });
});

export default router;
