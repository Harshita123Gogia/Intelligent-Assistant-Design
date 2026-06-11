import { useState } from "react";
import { Link } from "wouter";
import { Layout } from "@/components/layout";
import { AutoSaveTextarea } from "@/components/auto-save-textarea";
import { VideoPanel } from "@/components/video-panel";
import { GithubPanel } from "@/components/github-panel";
import { Target, ChevronRight, Lightbulb, ArrowRight } from "lucide-react";

export default function Exercise1() {
  const [showExample, setShowExample] = useState(false);

  return (
    <Layout>
      <div className="space-y-8">
        <VideoPanel />
        <GithubPanel />
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Link href="/" className="hover:text-foreground transition-colors">Dashboard</Link>
          <ChevronRight className="w-4 h-4" />
          <span className="text-foreground font-medium">Exercise 1 — Define Purpose</span>
        </div>

        {/* Header */}
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-xl bg-violet-50 border border-violet-200 flex items-center justify-center flex-shrink-0">
            <Target className="w-6 h-6 text-violet-600" />
          </div>
          <div>
            <p className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-1">Exercise 1 — Step 1</p>
            <h1 className="text-3xl font-bold text-foreground">Write Your GPT Purpose Statement</h1>
          </div>
        </div>

        {/* Scenario */}
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-5">
          <p className="text-xs font-bold text-amber-700 uppercase tracking-widest mb-2">Real-World Scenario</p>
          <p className="text-sm text-amber-900 leading-relaxed">
            You work at a small bakery. You receive 30+ WhatsApp inquiries daily about orders, pricing, and availability.
            You want to use a Project GPT to help manage responses.
          </p>
        </div>

        {/* Instructions */}
        <div className="bg-card border border-border rounded-xl p-6 space-y-3">
          <p className="font-semibold text-foreground">Instructions</p>
          <ol className="space-y-2 text-sm text-muted-foreground">
            <li className="flex gap-2"><span className="font-bold text-foreground min-w-[1.25rem]">1.</span>Write a one-sentence purpose statement using the formula: <span className="italic text-foreground">"This Project GPT helps me with ___ by doing ___."</span></li>
            <li className="flex gap-2"><span className="font-bold text-foreground min-w-[1.25rem]">2.</span>Identify exactly one primary task your GPT will do.</li>
            <li className="flex gap-2"><span className="font-bold text-foreground min-w-[1.25rem]">3.</span>List up to 3 secondary tasks (optional).</li>
            <li className="flex gap-2"><span className="font-bold text-foreground min-w-[1.25rem]">4.</span>Rewrite any "bad" purpose statement into a "good" one.</li>
          </ol>
        </div>

        {/* Fields */}
        <div className="space-y-6">
          <AutoSaveTextarea
            exerciseNumber={1}
            fieldKey="purpose_statement"
            label='1. Your Purpose Statement'
            placeholder='This Project GPT helps me with ___ by doing ___.'
          />
          <AutoSaveTextarea
            exerciseNumber={1}
            fieldKey="primary_task"
            label="2. Primary Task (exactly one)"
            placeholder="The single most important task this GPT performs..."
          />
          <AutoSaveTextarea
            exerciseNumber={1}
            fieldKey="secondary_tasks"
            label="3. Secondary Tasks (up to 3, optional)"
            placeholder="List secondary tasks, one per line..."
          />
          <AutoSaveTextarea
            exerciseNumber={1}
            fieldKey="rewrite_bad_statement"
            label='4. Rewrite a "Bad" Statement into a "Good" One'
            placeholder={"Bad: \"My GPT helps customers.\"\nGood: ..."}
          />
        </div>

        {/* Good vs Bad comparison */}
        <div className="bg-card border border-border rounded-xl p-6 space-y-4">
          <p className="font-semibold text-foreground text-sm uppercase tracking-wide">Good vs. Bad — Purpose Statements</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-red-50 border border-red-200 rounded-lg p-4">
              <p className="text-xs font-bold text-red-600 uppercase tracking-wider mb-2">Bad</p>
              <p className="text-sm text-red-900 italic">"My GPT helps my business."</p>
              <p className="text-xs text-red-700 mt-2">Too vague — no specific task, no defined scope, impossible to know what's in or out.</p>
            </div>
            <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-4">
              <p className="text-xs font-bold text-emerald-600 uppercase tracking-wider mb-2">Good</p>
              <p className="text-sm text-emerald-900 italic">"This Project GPT helps me with bakery customer inquiries by drafting accurate, friendly WhatsApp replies about orders and pricing."</p>
              <p className="text-xs text-emerald-700 mt-2">Specific task, clear output, instantly tells you what's in or out of scope.</p>
            </div>
          </div>
        </div>

        {/* Expected outcome */}
        <div className="border border-border rounded-xl overflow-hidden">
          <button
            onClick={() => setShowExample(!showExample)}
            className="w-full flex items-center justify-between px-6 py-4 bg-secondary/40 hover:bg-secondary/60 transition-colors text-left"
          >
            <div className="flex items-center gap-2">
              <Lightbulb className="w-4 h-4 text-primary" />
              <span className="text-sm font-semibold text-foreground">Expected Outcome</span>
              <span className="text-xs text-muted-foreground">(try the exercise first, then reveal)</span>
            </div>
            <span className="text-xs text-primary font-medium">{showExample ? "Hide" : "Reveal"}</span>
          </button>
          {showExample && (
            <div className="px-6 py-5 bg-card space-y-3 text-sm text-muted-foreground border-t border-border">
              <p><span className="font-semibold text-foreground">Purpose statement:</span> "This Project GPT helps me with bakery customer inquiries by drafting accurate, friendly WhatsApp replies about orders and pricing."</p>
              <p><span className="font-semibold text-foreground">Primary task:</span> Draft WhatsApp reply messages for incoming customer orders and pricing questions.</p>
              <p><span className="font-semibold text-foreground">You should be able to tell instantly</span> if a task is in or out of scope. "Write a marketing email" = out. "Reply to a customer asking about cake prices" = in.</p>
            </div>
          )}
        </div>

        {/* Next */}
        <div className="flex justify-end">
          <Link href="/exercise/2">
            <button className="flex items-center gap-2 bg-primary text-primary-foreground px-5 py-2.5 rounded-lg text-sm font-semibold hover:opacity-90 transition-opacity">
              Next: Role Identity <ArrowRight className="w-4 h-4" />
            </button>
          </Link>
        </div>
      </div>
    </Layout>
  );
}
