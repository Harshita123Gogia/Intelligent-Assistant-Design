import { useState } from "react";
import { Link } from "wouter";
import { Layout } from "@/components/layout";
import { AutoSaveTextarea } from "@/components/auto-save-textarea";
import { VideoPanel } from "@/components/video-panel";
import { GithubPanel } from "@/components/github-panel";
import { Map, ChevronRight, Lightbulb, ArrowRight, Check, X } from "lucide-react";

export default function Exercise3() {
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
          <span className="text-foreground font-medium">Exercise 3 — Scope & Input</span>
        </div>

        {/* Header */}
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center flex-shrink-0">
            <Map className="w-6 h-6 text-emerald-600" />
          </div>
          <div>
            <p className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-1">Exercise 3 — Steps 3 & 4</p>
            <h1 className="text-3xl font-bold text-foreground">Build Your Do / Don't List</h1>
          </div>
        </div>

        {/* Scenario */}
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-5">
          <p className="text-xs font-bold text-amber-700 uppercase tracking-widest mb-2">Real-World Scenario</p>
          <p className="text-sm text-amber-900 leading-relaxed">
            You run a travel agency and want a GPT that helps write personalized trip itineraries for clients based on a short brief.
          </p>
        </div>

        {/* Instructions */}
        <div className="bg-card border border-border rounded-xl p-6 space-y-3">
          <p className="font-semibold text-foreground">Instructions</p>
          <ol className="space-y-2 text-sm text-muted-foreground">
            <li className="flex gap-2"><span className="font-bold text-foreground min-w-[1.25rem]">1.</span>Create a SHOULD list with at least 5 items.</li>
            <li className="flex gap-2"><span className="font-bold text-foreground min-w-[1.25rem]">2.</span>Create a SHOULD NOT list with at least 5 items.</li>
            <li className="flex gap-2"><span className="font-bold text-foreground min-w-[1.25rem]">3.</span>Define the exact input format users will use (paste text, answer questions, etc.).</li>
            <li className="flex gap-2"><span className="font-bold text-foreground min-w-[1.25rem]">4.</span>Write the instruction sentence: <span className="italic text-foreground">"When the user gives input, always treat it as ___."</span></li>
          </ol>
        </div>

        {/* Should / Should Not visual guide */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-3">
              <Check className="w-4 h-4 text-emerald-600" />
              <p className="text-xs font-bold text-emerald-700 uppercase tracking-wider">SHOULD — What it DOES</p>
            </div>
            <ul className="space-y-1.5 text-xs text-emerald-800">
              <li>Ask for destination, budget, travel dates, and traveler count before generating</li>
              <li>Organize output by day</li>
              <li>Suggest real categories of activities (cultural, outdoor, dining)</li>
              <li>Adapt tone to the traveler type</li>
              <li>Request clarification for ambiguous inputs</li>
            </ul>
          </div>
          <div className="bg-red-50 border border-red-200 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-3">
              <X className="w-4 h-4 text-red-600" />
              <p className="text-xs font-bold text-red-700 uppercase tracking-wider">SHOULD NOT — What it AVOIDS</p>
            </div>
            <ul className="space-y-1.5 text-xs text-red-800">
              <li>Never invent hotel names or restaurant names</li>
              <li>Never assume dietary preferences</li>
              <li>Never recommend activities without knowing the budget</li>
              <li>Never generate if key inputs are missing</li>
              <li>Never use prices — they change too frequently</li>
            </ul>
          </div>
        </div>

        {/* Fields */}
        <div className="space-y-6">
          <AutoSaveTextarea
            exerciseNumber={3}
            fieldKey="should_list"
            label="1. SHOULD List (at least 5 items)"
            placeholder={"- Ask for destination, budget, travel dates, and traveler count\n- Organize output by day\n- ...\n- ...\n- ..."}
          />
          <AutoSaveTextarea
            exerciseNumber={3}
            fieldKey="should_not_list"
            label="2. SHOULD NOT List (at least 5 items)"
            placeholder={"- Never invent hotel names\n- Never assume dietary preferences\n- ...\n- ...\n- ..."}
          />
          <AutoSaveTextarea
            exerciseNumber={3}
            fieldKey="input_format"
            label="3. Input Format Definition"
            placeholder="User pastes a brief: Destination / Budget / Dates / Interests\n\nOR: User answers a structured set of questions one by one..."
          />
          <AutoSaveTextarea
            exerciseNumber={3}
            fieldKey="instruction_sentence"
            label='4. Instruction Sentence'
            placeholder='"When the user gives input, always treat it as ___."'
          />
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
              <p><span className="font-semibold text-foreground">SHOULD include:</span> Ask for destination, budget, travel dates, and traveler count before generating. Organize output by day.</p>
              <p><span className="font-semibold text-foreground">SHOULD NOT include:</span> Never invent hotel names. Never assume dietary preferences.</p>
              <p><span className="font-semibold text-foreground">Input format:</span> "User pastes a brief: Destination / Budget / Dates / Interests"</p>
            </div>
          )}
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-between">
          <Link href="/exercise/2">
            <button className="text-sm text-muted-foreground hover:text-foreground transition-colors px-4 py-2 rounded-lg border border-border hover:bg-secondary/50">
              Back: Role
            </button>
          </Link>
          <Link href="/exercise/4">
            <button className="flex items-center gap-2 bg-primary text-primary-foreground px-5 py-2.5 rounded-lg text-sm font-semibold hover:opacity-90 transition-opacity">
              Next: Output Format <ArrowRight className="w-4 h-4" />
            </button>
          </Link>
        </div>
      </div>
    </Layout>
  );
}
