import { Router } from "express";
import { db, exerciseResponsesTable } from "@workspace/db";
import { eq } from "drizzle-orm";
import {
  SaveResponseBody,
  UpdateResponseBody,
  UpdateResponseParams,
  DeleteResponseParams,
} from "@workspace/api-zod";

const router = Router();

router.get("/", async (req, res) => {
  const responses = await db.select().from(exerciseResponsesTable);
  res.json(responses);
});

router.post("/", async (req, res) => {
  const parsed = SaveResponseBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid input" });
    return;
  }
  const { exerciseNumber, fieldKey, content } = parsed.data;
  const [created] = await db
    .insert(exerciseResponsesTable)
    .values({ exerciseNumber, fieldKey, content })
    .returning();
  res.status(201).json(created);
});

router.delete("/reset", async (_req, res) => {
  await db.delete(exerciseResponsesTable);
  res.status(204).send();
});

router.patch("/:id", async (req, res) => {
  const paramsParsed = UpdateResponseParams.safeParse({ id: Number(req.params.id) });
  if (!paramsParsed.success) {
    res.status(400).json({ error: "Invalid id" });
    return;
  }
  const bodyParsed = UpdateResponseBody.safeParse(req.body);
  if (!bodyParsed.success) {
    res.status(400).json({ error: "Invalid input" });
    return;
  }
  const [updated] = await db
    .update(exerciseResponsesTable)
    .set({ content: bodyParsed.data.content, updatedAt: new Date() })
    .where(eq(exerciseResponsesTable.id, paramsParsed.data.id))
    .returning();
  if (!updated) {
    res.status(404).json({ error: "Not found" });
    return;
  }
  res.json(updated);
});

router.delete("/:id", async (req, res) => {
  const paramsParsed = DeleteResponseParams.safeParse({ id: Number(req.params.id) });
  if (!paramsParsed.success) {
    res.status(400).json({ error: "Invalid id" });
    return;
  }
  await db
    .delete(exerciseResponsesTable)
    .where(eq(exerciseResponsesTable.id, paramsParsed.data.id));
  res.status(204).send();
});

export default router;
