import { useState } from "react";
import { Link } from "wouter";
import { Layout } from "@/components/layout";
import { AutoSaveTextarea } from "@/components/auto-save-textarea";
import { VideoPanel } from "@/components/video-panel";
import { GithubPanel } from "@/components/github-panel";
import { FileText, ChevronRight, Lightbulb } from "lucide-react";

export default function Exercise4() {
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
          <span className="text-foreground font-medium">Exercise 4 — Output Format</span>
        </div>

        {/* Header */}
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-xl bg-orange-50 border border-orange-200 flex items-center justify-center flex-shrink-0">
            <FileText className="w-6 h-6 text-orange-600" />
          </div>
          <div>
            <p className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-1">Exercise 4 — Step 5</p>
            <h1 className="text-3xl font-bold text-foreground">Design a Consistent Output Template</h1>
          </div>
        </div>

        {/* Scenario */}
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-5">
          <p className="text-xs font-bold text-amber-700 uppercase tracking-widest mb-2">Real-World Scenario</p>
          <p className="text-sm text-amber-900 leading-relaxed">
            You are a product manager who wants a GPT to help write user stories from feature requests submitted by the engineering team.
          </p>
        </div>

        {/* Instructions */}
        <div className="bg-card border border-border rounded-xl p-6 space-y-3">
          <p className="font-semibold text-foreground">Instructions</p>
          <ol className="space-y-2 text-sm text-muted-foreground">
            <li className="flex gap-2"><span className="font-bold text-foreground min-w-[1.25rem]">1.</span>Define the exact output structure your GPT should always use.</li>
            <li className="flex gap-2"><span className="font-bold text-foreground min-w-[1.25rem]">2.</span>Choose your format type: bullets, numbered steps, table, headings, or JSON.</li>
            <li className="flex gap-2"><span className="font-bold text-foreground min-w-[1.25rem]">3.</span>Write a sample "ideal output" for one feature request.</li>
            <li className="flex gap-2"><span className="font-bold text-foreground min-w-[1.25rem]">4.</span>Identify what would make an output "bad" — and write that version too.</li>
          </ol>
        </div>

        {/* Format type guide */}
        <div className="bg-card border border-border rounded-xl p-5">
          <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-3">Format Types — When to Use Each</p>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 text-xs">
            {[
              { type: "Bullets", use: "Lists, options, items without sequence" },
              { type: "Numbered steps", use: "Ordered processes, how-tos" },
              { type: "Table", use: "Comparisons, structured data" },
              { type: "Headings", use: "Long-form reports, documents" },
              { type: "JSON", use: "Technical outputs, data feeds" },
            ].map((f) => (
              <div key={f.type} className="bg-secondary/40 rounded-lg p-3">
                <p className="font-bold text-foreground mb-0.5">{f.type}</p>
                <p className="text-muted-foreground">{f.use}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Fields */}
        <div className="space-y-6">
          <AutoSaveTextarea
            exerciseNumber={4}
            fieldKey="output_structure"
            label="1. Output Structure (the template your GPT will always follow)"
            placeholder={"1. User story (As a... I want... So that...)\n2. Acceptance criteria (bullet list)\n3. Edge cases\n4. Priority (High/Medium/Low)"}
          />
          <AutoSaveTextarea
            exerciseNumber={4}
            fieldKey="format_type"
            label="2. Format Type Choice — and Why"
            placeholder="I chose [format type] because..."
          />
          <AutoSaveTextarea
            exerciseNumber={4}
            fieldKey="ideal_output_sample"
            label="3. Sample Ideal Output (write one for a feature request)"
            placeholder={"Feature request: Add dark mode to the dashboard\n\n1. User story:\nAs a power user, I want to switch the dashboard to dark mode so that I can reduce eye strain during late-night sessions.\n\n2. Acceptance criteria:\n- Toggle button in settings > appearance\n- Persists across sessions\n- ...\n\n3. Edge cases:\n- ...\n\n4. Priority: Medium"}
          />
          <AutoSaveTextarea
            exerciseNumber={4}
            fieldKey="bad_output_sample"
            label="4. Bad Output Version — What Makes It Fail?"
            placeholder={"Bad output example:\n\"The user wants dark mode. It should be added to the settings. This is probably a medium priority thing.\"\n\nWhat's wrong: ..."}
          />
        </div>

        {/* Good vs Bad */}
        <div className="bg-card border border-border rounded-xl p-6 space-y-4">
          <p className="font-semibold text-foreground text-sm uppercase tracking-wide">Good vs. Bad — Output Formats</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-red-50 border border-red-200 rounded-lg p-4">
              <p className="text-xs font-bold text-red-600 uppercase tracking-wider mb-2">Bad Output</p>
              <p className="text-sm text-red-900 italic">"The user wants to be able to reset their password. Someone should add a forgot password button. Maybe also email them a link. It's important for security."</p>
              <p className="text-xs text-red-700 mt-2">Wall of text, no structure, missing acceptance criteria, no priority, invented assumptions.</p>
            </div>
            <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-4">
              <p className="text-xs font-bold text-emerald-600 uppercase tracking-wider mb-2">Good Output</p>
              <p className="text-sm text-emerald-900">
                <strong>1. User story:</strong> As a user, I want to reset my password via email so that I can regain access if I forget it.<br/>
                <strong>2. Acceptance criteria:</strong> Reset link sent within 60s, link expires in 24h, requires new password + confirmation<br/>
                <strong>3. Edge cases:</strong> Unregistered email, expired link, same password reuse<br/>
                <strong>4. Priority:</strong> High
              </p>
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
              <p><span className="font-semibold text-foreground">Good structure:</span></p>
              <ol className="list-decimal list-inside space-y-1 ml-2">
                <li>User story (As a... I want... So that...)</li>
                <li>Acceptance criteria (bullet list)</li>
                <li>Edge cases</li>
                <li>Priority (High/Medium/Low)</li>
              </ol>
              <p className="mt-2"><span className="font-semibold text-foreground">Bad output:</span> a wall of text with no structure, missing acceptance criteria, or invented technical details.</p>
            </div>
          )}
        </div>

        {/* Final completion message */}
        <div className="bg-primary/10 border border-primary/30 rounded-xl p-6 text-center space-y-2">
          <p className="text-lg font-bold text-primary">You've reached the last exercise.</p>
          <p className="text-sm text-muted-foreground">Once all fields are complete, your GPT framework is ready to use. Head back to the dashboard to check your progress.</p>
          <Link href="/">
            <button className="mt-3 bg-primary text-primary-foreground px-5 py-2.5 rounded-lg text-sm font-semibold hover:opacity-90 transition-opacity inline-block">
              Back to Dashboard
            </button>
          </Link>
        </div>

        {/* Navigation */}
        <div className="flex items-start">
          <Link href="/exercise/3">
            <button className="text-sm text-muted-foreground hover:text-foreground transition-colors px-4 py-2 rounded-lg border border-border hover:bg-secondary/50">
              Back: Scope & Input
            </button>
          </Link>
        </div>
      </div>
    </Layout>
  );
}
