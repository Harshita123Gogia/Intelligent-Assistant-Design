import { useState } from "react";
import { Link } from "wouter";
import { Layout } from "@/components/layout";
import { AutoSaveTextarea } from "@/components/auto-save-textarea";
import { VideoPanel } from "@/components/video-panel";
import { GithubPanel } from "@/components/github-panel";
import { UserCheck, ChevronRight, Lightbulb, ArrowRight } from "lucide-react";

export default function Exercise2() {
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
          <span className="text-foreground font-medium">Exercise 2 — Define Role</span>
        </div>

        {/* Header */}
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-xl bg-blue-50 border border-blue-200 flex items-center justify-center flex-shrink-0">
            <UserCheck className="w-6 h-6 text-blue-600" />
          </div>
          <div>
            <p className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-1">Exercise 2 — Step 2</p>
            <h1 className="text-3xl font-bold text-foreground">Craft a Role Identity for Your GPT</h1>
          </div>
        </div>

        {/* Scenario */}
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-5">
          <p className="text-xs font-bold text-amber-700 uppercase tracking-widest mb-2">Real-World Scenario</p>
          <p className="text-sm text-amber-900 leading-relaxed">
            You are a freelance resume writer. You help clients improve their CVs. You want a GPT that reviews resumes and suggests improvements.
          </p>
        </div>

        {/* Instructions */}
        <div className="bg-card border border-border rounded-xl p-6 space-y-3">
          <p className="font-semibold text-foreground">Instructions</p>
          <ol className="space-y-2 text-sm text-muted-foreground">
            <li className="flex gap-2"><span className="font-bold text-foreground min-w-[1.25rem]">1.</span>Write a role statement using: <span className="italic text-foreground">"You are a [role] with [experience] who specializes in [area]."</span></li>
            <li className="flex gap-2"><span className="font-bold text-foreground min-w-[1.25rem]">2.</span>Explain in 2–3 sentences why this role identity matters for output quality.</li>
            <li className="flex gap-2"><span className="font-bold text-foreground min-w-[1.25rem]">3.</span>Write one "weak" role statement and one "strong" role statement, then compare them.</li>
          </ol>
        </div>

        {/* Why role identity matters */}
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-5 text-sm text-blue-900 leading-relaxed">
          <p className="font-bold text-blue-700 text-xs uppercase tracking-widest mb-2">Why This Matters</p>
          Role identity gives your GPT a decision-making lens. Without a defined role, every response comes from a generic "assistant" perspective.
          With a specific role, your GPT filters what advice it gives, what tone it uses, and what it treats as important or not.
        </div>

        {/* Fields */}
        <div className="space-y-6">
          <AutoSaveTextarea
            exerciseNumber={2}
            fieldKey="role_statement"
            label="1. Your Role Statement"
            placeholder='You are a [role] with [experience] who specializes in [area].'
          />
          <AutoSaveTextarea
            exerciseNumber={2}
            fieldKey="why_role_matters"
            label="2. Why This Role Identity Matters (2–3 sentences)"
            placeholder="Explain how this specific role shapes the GPT's outputs..."
          />
          <AutoSaveTextarea
            exerciseNumber={2}
            fieldKey="weak_role_statement"
            label='3a. Weak Role Statement'
            placeholder='Example of a vague, unhelpful role definition...'
          />
          <AutoSaveTextarea
            exerciseNumber={2}
            fieldKey="strong_role_statement"
            label='3b. Strong Role Statement'
            placeholder='Example of a precise, experience-rich role definition...'
          />
          <AutoSaveTextarea
            exerciseNumber={2}
            fieldKey="comparison"
            label="4. Compare the Two — What Changes?"
            placeholder="Describe how the outputs would differ between the weak and strong role..."
          />
        </div>

        {/* Good vs Bad comparison */}
        <div className="bg-card border border-border rounded-xl p-6 space-y-4">
          <p className="font-semibold text-foreground text-sm uppercase tracking-wide">Weak vs. Strong — Role Statements</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-red-50 border border-red-200 rounded-lg p-4">
              <p className="text-xs font-bold text-red-600 uppercase tracking-wider mb-2">Weak</p>
              <p className="text-sm text-red-900 italic">"You are a helpful assistant."</p>
              <p className="text-xs text-red-700 mt-2">No expertise, no specialization, no decision-making lens. Generic advice from nowhere in particular.</p>
            </div>
            <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-4">
              <p className="text-xs font-bold text-emerald-600 uppercase tracking-wider mb-2">Strong</p>
              <p className="text-sm text-emerald-900 italic">"You are a professional resume consultant with 15 years of experience in tech hiring who specializes in transforming generic CVs into achievement-focused documents for software engineers."</p>
              <p className="text-xs text-emerald-700 mt-2">Specific lens, specific audience, specific value. Every suggestion is filtered through a coherent perspective.</p>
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
              <p><span className="font-semibold text-foreground">Strong example:</span> "You are a professional resume consultant with 15 years of experience in tech hiring who specializes in transforming generic CVs into achievement-focused documents for software engineers."</p>
              <p>Compare this to "You are a helpful assistant" — the first gives GPT a <span className="font-medium text-foreground">decision-making lens</span>: what to prioritize, what tone to use, what counts as a good vs. bad suggestion.</p>
            </div>
          )}
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-between">
          <Link href="/exercise/1">
            <button className="text-sm text-muted-foreground hover:text-foreground transition-colors px-4 py-2 rounded-lg border border-border hover:bg-secondary/50">
              Back: Purpose
            </button>
          </Link>
          <Link href="/exercise/3">
            <button className="flex items-center gap-2 bg-primary text-primary-foreground px-5 py-2.5 rounded-lg text-sm font-semibold hover:opacity-90 transition-opacity">
              Next: Scope & Input <ArrowRight className="w-4 h-4" />
            </button>
          </Link>
        </div>
      </div>
    </Layout>
  );
}
