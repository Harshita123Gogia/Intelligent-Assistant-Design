import { useState } from "react";
import { Link } from "wouter";
import {
  useGetProgress,
  useResetResponses,
  getGetProgressQueryKey,
  getListResponsesQueryKey,
} from "@workspace/api-client-react";
import { useQueryClient, useMutation } from "@tanstack/react-query";
import { Layout } from "@/components/layout";
import { VideoPanel } from "@/components/video-panel";
import { GithubPanel } from "@/components/github-panel";
import { SubmissionSummary } from "@/components/submission-summary";
import { ResetDialog } from "@/components/reset-dialog";
import { ArrowRight, Target, UserCheck, Map, FileText, Sparkles, Check } from "lucide-react";

const EXERCISES = [
  {
    number: 1,
    title: "Define Purpose",
    subtitle: "Step 1",
    description: "Write a clear purpose statement for your GPT using a proven formula. Identify primary and secondary tasks.",
    scenario: "Bakery WhatsApp customer inquiries",
    icon: Target,
    color: "from-violet-500 to-indigo-500",
    bg: "bg-violet-50",
    border: "border-violet-200",
    textColor: "text-violet-700",
    fields: 4,
  },
  {
    number: 2,
    title: "Craft a Role Identity",
    subtitle: "Step 2",
    description: "Give your GPT a persona with experience and specialization that shapes every output it produces.",
    scenario: "Freelance resume writer consultant",
    icon: UserCheck,
    color: "from-blue-500 to-cyan-500",
    bg: "bg-blue-50",
    border: "border-blue-200",
    textColor: "text-blue-700",
    fields: 5,
  },
  {
    number: 3,
    title: "Scope & Input",
    subtitle: "Steps 3 & 4",
    description: "Define what your GPT should and should not do. Specify the exact input format it expects.",
    scenario: "Travel agency itinerary planner",
    icon: Map,
    color: "from-emerald-500 to-teal-500",
    bg: "bg-emerald-50",
    border: "border-emerald-200",
    textColor: "text-emerald-700",
    fields: 4,
  },
  {
    number: 4,
    title: "Output Format",
    subtitle: "Step 5",
    description: "Design a consistent output template. Compare good vs. bad outputs and write your ideal structure.",
    scenario: "Product manager user story writer",
    icon: FileText,
    color: "from-orange-500 to-amber-500",
    bg: "bg-orange-50",
    border: "border-orange-200",
    textColor: "text-orange-700",
    fields: 4,
  },
];

async function seedExamples() {
  const res = await fetch("/api/seed-examples", { method: "POST" });
  if (!res.ok) throw new Error("Failed to load examples");
  return res.json();
}

export default function Home() {
  const queryClient = useQueryClient();
  const { data: progress } = useGetProgress({
    query: { queryKey: getGetProgressQueryKey() },
  });

  const [seeded, setSeeded] = useState(false);

  const resetMutation = useResetResponses({
    mutation: {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getListResponsesQueryKey() });
        queryClient.invalidateQueries({ queryKey: getGetProgressQueryKey() });
      },
    },
  });

  const seedMutation = useMutation({
    mutationFn: seedExamples,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: getListResponsesQueryKey() });
      queryClient.invalidateQueries({ queryKey: getGetProgressQueryKey() });
      setSeeded(true);
      setTimeout(() => setSeeded(false), 3000);
    },
  });

  return (
    <Layout>
      <div className="space-y-10">
        <VideoPanel />
        <GithubPanel />
        {/* Header */}
        <div className="space-y-3">
          <div className="inline-block bg-primary/10 text-primary text-xs font-semibold tracking-widest uppercase px-3 py-1 rounded-full">
            Lesson 2
          </div>
          <h1 className="text-4xl font-bold tracking-tight text-foreground leading-tight">
            Design Like a Pro
          </h1>
          <p className="text-lg text-muted-foreground max-w-xl leading-relaxed">
            Craft the purpose, role, scope, and output format for your intelligent assistant — the four decisions that determine everything.
          </p>
        </div>

        {/* Progress summary + Load Examples */}
        <div className="bg-card border border-border rounded-xl p-6 shadow-sm space-y-5">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-sm font-medium text-muted-foreground uppercase tracking-wide">Overall progress</p>
              <p className="text-3xl font-bold text-foreground mt-1">
                {progress ? `${Math.round(progress.completionPercent)}%` : "—"}
              </p>
            </div>
            <div className="flex flex-col items-end gap-2">
              {progress && (
                <p className="text-sm text-muted-foreground">
                  {progress.completedFields} of {progress.totalFields} fields complete
                </p>
              )}
              <button
                onClick={() => seedMutation.mutate()}
                disabled={seedMutation.isPending || seeded}
                className="flex items-center gap-2 text-sm font-semibold px-4 py-2 rounded-lg border border-primary/40 text-primary bg-primary/5 hover:bg-primary/10 disabled:opacity-60 transition-all"
              >
                {seeded ? (
                  <>
                    <Check className="w-4 h-4" />
                    Answers loaded
                  </>
                ) : seedMutation.isPending ? (
                  <>
                    <span className="w-4 h-4 rounded-full border-2 border-primary border-t-transparent animate-spin" />
                    Loading…
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    Load example answers
                  </>
                )}
              </button>
              <ResetDialog
                onConfirm={() => resetMutation.mutate()}
                isResetting={resetMutation.isPending}
              />
            </div>
          </div>

          {progress && (
            <div className="h-2 bg-secondary rounded-full overflow-hidden">
              <div
                className="h-full bg-primary rounded-full transition-all duration-700 ease-out"
                style={{ width: `${progress.completionPercent}%` }}
              />
            </div>
          )}

          {progress?.completedFields === progress?.totalFields && (progress?.totalFields ?? 0) > 0 && (
            <p className="text-sm font-semibold text-primary">
              All exercises complete — your GPT framework is ready.
            </p>
          )}
        </div>

        {/* Submission summary */}
        <SubmissionSummary />

        {/* Exercise cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {EXERCISES.map((ex) => {
            const exProgress = progress?.byExercise?.find((e) => e.exerciseNumber === ex.number);
            const completed = exProgress?.completedFields ?? 0;
            const total = exProgress?.totalFields ?? ex.fields;
            const pct = total > 0 ? Math.round((completed / total) * 100) : 0;
            const isComplete = completed === total && total > 0;

            return (
              <Link key={ex.number} href={`/exercise/${ex.number}`}>
                <div
                  className={`group relative bg-card border ${isComplete ? "border-primary/40" : "border-border"} rounded-xl p-6 hover:shadow-md transition-all duration-200 cursor-pointer hover:-translate-y-0.5`}
                >
                  <div className="flex items-start gap-4">
                    <div className={`flex-shrink-0 w-11 h-11 rounded-xl ${ex.bg} ${ex.border} border flex items-center justify-center`}>
                      <ex.icon className={`w-5 h-5 ${ex.textColor}`} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                          Exercise {ex.number} — {ex.subtitle}
                        </span>
                        {isComplete && (
                          <span className="text-xs font-semibold text-primary bg-primary/10 px-2 py-0.5 rounded-full">
                            Complete
                          </span>
                        )}
                      </div>
                      <h3 className="text-base font-bold text-foreground mb-1">{ex.title}</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed mb-3">{ex.description}</p>
                      <div className="text-xs text-muted-foreground bg-secondary/60 px-2.5 py-1 rounded-md inline-block">
                        Scenario: {ex.scenario}
                      </div>
                    </div>
                  </div>

                  <div className="mt-5 pt-4 border-t border-border">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs text-muted-foreground">{completed}/{total} fields</span>
                      <span className="text-xs font-semibold text-foreground">{pct}%</span>
                    </div>
                    <div className="h-1.5 bg-secondary rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-500 bg-gradient-to-r ${ex.color}`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>

                  <div className="absolute bottom-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity">
                    <ArrowRight className="w-4 h-4 text-muted-foreground" />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Topic context */}
        <div className="bg-card border border-border rounded-xl p-6 text-sm text-muted-foreground">
          <p className="font-semibold text-foreground mb-1 text-base">About this lesson</p>
          <p className="leading-relaxed">
            Part of <span className="font-medium text-foreground">Topic 1 — Build Your Own GPT: From Idea to Intelligent Assistant</span>.
            Each exercise builds on a real-world scenario to help you internalize the framework step by step.
          </p>
        </div>
      </div>
    </Layout>
  );
}
