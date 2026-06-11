import { useState, useRef, useEffect } from "react";
import { useGithubRepo, parseGithubRepo, fetchRepoInfo, type GithubRepoInfo } from "@/hooks/use-github-repo";
import { Github, ChevronDown, ChevronUp, X, ExternalLink, Star, GitBranch, Circle } from "lucide-react";

const LANGUAGE_COLORS: Record<string, string> = {
  TypeScript: "#3178c6",
  JavaScript: "#f1e05a",
  Python: "#3572A5",
  Rust: "#dea584",
  Go: "#00ADD8",
  Java: "#b07219",
  "C#": "#178600",
  HTML: "#e34c26",
  CSS: "#563d7c",
  Shell: "#89e051",
};

export function GithubPanel() {
  const { url, setUrl } = useGithubRepo();
  const [open, setOpen] = useState(() => {
    try {
      return localStorage.getItem("gpt-workbook-github-open") === "true";
    } catch {
      return false;
    }
  });
  const [draft, setDraft] = useState(url);
  const [editing, setEditing] = useState(!url);
  const [repoInfo, setRepoInfo] = useState<GithubRepoInfo | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Fetch repo info whenever url changes
  useEffect(() => {
    if (!url) {
      setRepoInfo(null);
      setError(null);
      return;
    }
    const parsed = parseGithubRepo(url);
    if (!parsed) {
      setError("Not a valid GitHub repository URL.");
      setRepoInfo(null);
      return;
    }
    setLoading(true);
    setError(null);
    fetchRepoInfo(parsed.owner, parsed.repo)
      .then((info) => {
        setRepoInfo(info);
        setError(null);
      })
      .catch(() => {
        setError("Could not load repository. Make sure it is public.");
        setRepoInfo(null);
      })
      .finally(() => setLoading(false));
  }, [url]);

  const toggleOpen = () => {
    const next = !open;
    setOpen(next);
    try {
      localStorage.setItem("gpt-workbook-github-open", String(next));
    } catch {
      // ignore
    }
    if (next && !url) setEditing(true);
  };

  const handleSave = () => {
    setUrl(draft);
    setEditing(false);
  };

  const handleClear = () => {
    setUrl("");
    setDraft("");
    setRepoInfo(null);
    setEditing(true);
    setTimeout(() => inputRef.current?.focus(), 50);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") handleSave();
    if (e.key === "Escape") {
      setDraft(url);
      setEditing(false);
    }
  };

  return (
    <div className="border border-border rounded-xl overflow-hidden bg-card mb-6">
      {/* Toggle bar */}
      <button
        onClick={toggleOpen}
        className="w-full flex items-center justify-between px-5 py-3.5 hover:bg-secondary/40 transition-colors text-left"
      >
        <div className="flex items-center gap-2.5">
          <Github className="w-4 h-4 text-foreground" />
          <span className="text-sm font-semibold text-foreground">GitHub Repository</span>
          {repoInfo && !open && (
            <span className="text-xs text-muted-foreground font-mono">{repoInfo.full_name}</span>
          )}
        </div>
        {open ? (
          <ChevronUp className="w-4 h-4 text-muted-foreground" />
        ) : (
          <ChevronDown className="w-4 h-4 text-muted-foreground" />
        )}
      </button>

      {open && (
        <div className="border-t border-border">
          {/* URL input row */}
          <div className="flex items-center gap-2 px-5 py-3 bg-secondary/20 border-b border-border">
            <Github className="w-3.5 h-3.5 text-muted-foreground flex-shrink-0" />
            {editing ? (
              <>
                <input
                  ref={inputRef}
                  autoFocus
                  type="url"
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="https://github.com/username/repository"
                  className="flex-1 text-sm bg-transparent outline-none text-foreground placeholder:text-muted-foreground font-mono"
                />
                <button
                  onClick={handleSave}
                  disabled={!draft.trim()}
                  className="text-xs font-semibold text-primary hover:opacity-80 disabled:opacity-40 transition-opacity px-2"
                >
                  Link
                </button>
              </>
            ) : (
              <>
                <span className="flex-1 text-sm text-muted-foreground truncate font-mono">{url}</span>
                <button
                  onClick={() => { setDraft(url); setEditing(true); }}
                  className="text-xs font-semibold text-primary hover:opacity-80 transition-opacity px-1"
                >
                  Change
                </button>
                <button onClick={handleClear} className="text-muted-foreground hover:text-foreground transition-colors ml-1">
                  <X className="w-3.5 h-3.5" />
                </button>
              </>
            )}
          </div>

          {/* Repo card */}
          {loading && (
            <div className="px-5 py-5 flex items-center gap-2 text-sm text-muted-foreground">
              <span className="w-4 h-4 rounded-full border-2 border-primary border-t-transparent animate-spin" />
              Loading repository…
            </div>
          )}

          {error && !loading && (
            <div className="px-5 py-4 text-sm text-destructive">{error}</div>
          )}

          {repoInfo && !loading && (
            <div className="px-5 py-5 space-y-3">
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-mono text-sm font-bold text-foreground">{repoInfo.full_name}</span>
                    <span className={`text-xs px-2 py-0.5 rounded-full border font-medium ${
                      repoInfo.visibility === "public"
                        ? "bg-emerald-50 border-emerald-200 text-emerald-700"
                        : "bg-secondary border-border text-muted-foreground"
                    }`}>
                      {repoInfo.visibility}
                    </span>
                  </div>
                  {repoInfo.description && (
                    <p className="text-sm text-muted-foreground leading-snug">{repoInfo.description}</p>
                  )}
                </div>
                <a
                  href={repoInfo.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="flex-shrink-0 flex items-center gap-1.5 text-xs font-semibold text-primary hover:opacity-80 transition-opacity bg-primary/10 px-3 py-1.5 rounded-lg"
                >
                  Open <ExternalLink className="w-3 h-3" />
                </a>
              </div>

              <div className="flex items-center gap-4 text-xs text-muted-foreground pt-1">
                {repoInfo.language && (
                  <span className="flex items-center gap-1.5">
                    <Circle
                      className="w-2.5 h-2.5 fill-current"
                      style={{ color: LANGUAGE_COLORS[repoInfo.language] ?? "#8b949e" }}
                    />
                    {repoInfo.language}
                  </span>
                )}
                <span className="flex items-center gap-1">
                  <Star className="w-3 h-3" />
                  {repoInfo.stargazers_count.toLocaleString()}
                </span>
                <span className="flex items-center gap-1">
                  <GitBranch className="w-3 h-3" />
                  {repoInfo.default_branch}
                </span>
              </div>
            </div>
          )}

          {!url && editing && (
            <div className="px-5 py-8 text-center space-y-2">
              <p className="text-sm text-muted-foreground">Paste a public GitHub repository link to attach it to this workbook.</p>
              <div className="text-xs text-muted-foreground bg-secondary px-3 py-1.5 rounded-md inline-block font-mono mt-2">
                github.com/username/repository
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
