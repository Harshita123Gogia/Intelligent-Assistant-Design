import { pgTable, serial, integer, text, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const exerciseResponsesTable = pgTable("exercise_responses", {
  id: serial("id").primaryKey(),
  exerciseNumber: integer("exercise_number").notNull(),
  fieldKey: text("field_key").notNull(),
  content: text("content").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const insertExerciseResponseSchema = createInsertSchema(exerciseResponsesTable).omit({ id: true, createdAt: true, updatedAt: true });
export const updateExerciseResponseSchema = z.object({ content: z.string() });

export type InsertExerciseResponse = z.infer<typeof insertExerciseResponseSchema>;
export type ExerciseResponse = typeof exerciseResponsesTable.$inferSelect;
