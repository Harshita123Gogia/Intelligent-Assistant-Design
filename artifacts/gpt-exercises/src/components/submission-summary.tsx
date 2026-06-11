import { useState, useEffect } from "react";
import { useGithubRepo } from "@/hooks/use-github-repo";
import { useVideoUrl } from "@/hooks/use-video-url";
import { ClipboardCopy, Check, FileEdit } from "lucide-react";

const NOTES_KEY = "gpt-workbook-submission-notes";

function useNotes() {
  const [notes, setNotesState] = useState<string>(() => {
    try { return localStorage.getItem(NOTES_KEY) ?? ""; } catch { return ""; }
  });
  const setNotes = (v: string) => {
    setNotesState(v);
    try {
      if (v) localStorage.setItem(NOTES_KEY, v);
      else localStorage.removeItem(NOTES_KEY);
    } catch { /* ignore */ }
  };
  return { notes, setNotes };
}

export function SubmissionSummary() {
  const { url: videoUrl } = useVideoUrl();
  const { url: githubUrl } = useGithubRepo();
  const { notes, setNotes } = useNotes();
  const [copied, setCopied] = useState(false);
  const [open, setOpen] = useState(false);

  // open automatically if notes already exist
  useEffect(() => {
    try {
      const saved = localStorage.getItem(NOTES_KEY);
      if (saved) setOpen(true);
    } catch { /* ignore */ }
  }, []);

  const buildText = () => {
    const lines: string[] = [];
    lines.push("GPT Exercise Workbook — Submission Summary");
    lines.push("Topic 1 · Lesson 2: Design Like a Pro");
    lines.push("");
    if (videoUrl) lines.push(`Lesson video: ${videoUrl}`);
    if (githubUrl) lines.push(`GitHub repo:  ${githubUrl}`);
    if (videoUrl || githubUrl) lines.push("");
    lines.push("Key takeaways & notes:");
    lines.push(notes.trim() || "(none)");
    return lines.join("\n");
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(buildText());
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // fallback
      const el = document.createElement("textarea");
      el.value = buildText();
      document.body.appendChild(el);
      el.select();
      document.execCommand("copy");
      document.body.removeChild(el);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="border border-border rounded-xl overflow-hidden bg-card">
      {/* Header */}
      <button
        onClick={() => setOpen((o) => !o)}
        className="w-full flex items-center justify-between px-5 py-4 hover:bg-secondary/40 transition-colors text-left"
      >
        <div className="flex items-center gap-2.5">
          <FileEdit className="w-4 h-4 text-primary" />
          <span className="text-sm font-semibold text-foreground">Submission Summary</span>
          <span className="text-xs text-muted-foreground">— copy your work to submit to your course</span>
        </div>
        <svg
          className={`w-4 h-4 text-muted-foreground transition-transform ${open ? "rotate-180" : ""}`}
          fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {open && (
        <div className="border-t border-border">
          {/* Auto-populated fields */}
          <div className="px-5 pt-4 pb-2 space-y-2">
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-3">Auto-filled from your panels</p>
            <div className="grid gap-2">
              <SummaryField label="Lesson video" value={videoUrl} placeholder="No video linked yet — add one via the Lesson Video panel" />
              <SummaryField label="GitHub repo" value={githubUrl} placeholder="No repo linked yet — add one via the GitHub Repository panel" />
            </div>
          </div>

          {/* Notes textarea */}
          <div className="px-5 pt-3 pb-4 space-y-2">
            <label className="text-xs font-semibold text-muted-foreground uppercase tracking-widest block">
              Key takeaways &amp; notes
            </label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder={"What was the most important thing you learned?\nWhat will you do differently when designing your next GPT?\nAny questions you want to bring to the next session?"}
              rows={5}
              className="w-full text-sm bg-secondary/30 border border-border rounded-lg px-3 py-2.5 resize-none outline-none focus:ring-2 focus:ring-primary/30 text-foreground placeholder:text-muted-foreground/60 leading-relaxed transition"
            />
          </div>

          {/* Copy button + preview */}
          <div className="border-t border-border px-5 py-3 flex items-center justify-between gap-3 bg-secondary/10">
            <p className="text-xs text-muted-foreground">
              Copies video link, GitHub repo, and your notes as plain text.
            </p>
            <button
              onClick={handleCopy}
              className={`flex items-center gap-2 text-sm font-semibold px-4 py-2 rounded-lg transition-all ${
                copied
                  ? "bg-emerald-100 text-emerald-700 border border-emerald-200"
                  : "bg-primary text-primary-foreground hover:opacity-90"
              }`}
            >
              {copied ? (
                <><Check className="w-3.5 h-3.5" /> Copied!</>
              ) : (
                <><ClipboardCopy className="w-3.5 h-3.5" /> Copy to clipboard</>
              )}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function SummaryField({ label, value, placeholder }: { label: string; value: string; placeholder: string }) {
  return (
    <div className="flex items-start gap-3 text-sm">
      <span className="text-muted-foreground w-24 flex-shrink-0 pt-0.5 text-xs font-medium">{label}</span>
      {value ? (
        <span className="font-mono text-foreground break-all">{value}</span>
      ) : (
        <span className="text-muted-foreground/60 italic text-xs">{placeholder}</span>
      )}
    </div>
  );
}
