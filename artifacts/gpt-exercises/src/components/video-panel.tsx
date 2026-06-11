import { useState, useRef } from "react";
import { useVideoUrl, getEmbedUrl } from "@/hooks/use-video-url";
import { Video, ChevronDown, ChevronUp, X, Link } from "lucide-react";

export function VideoPanel() {
  const { url, setUrl } = useVideoUrl();
  const [open, setOpen] = useState(() => {
    try {
      return localStorage.getItem("gpt-workbook-video-open") === "true";
    } catch {
      return false;
    }
  });
  const [draft, setDraft] = useState(url);
  const [editing, setEditing] = useState(!url);
  const inputRef = useRef<HTMLInputElement>(null);

  const embedUrl = getEmbedUrl(url);

  const toggleOpen = () => {
    const next = !open;
    setOpen(next);
    try {
      localStorage.setItem("gpt-workbook-video-open", String(next));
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
          <Video className="w-4 h-4 text-primary" />
          <span className="text-sm font-semibold text-foreground">Lesson Video</span>
          {url && !open && (
            <span className="text-xs text-muted-foreground truncate max-w-[240px]">{url}</span>
          )}
        </div>
        {open ? (
          <ChevronUp className="w-4 h-4 text-muted-foreground" />
        ) : (
          <ChevronDown className="w-4 h-4 text-muted-foreground" />
        )}
      </button>

      {/* Expanded panel */}
      {open && (
        <div className="border-t border-border">
          {/* URL input row */}
          <div className="flex items-center gap-2 px-5 py-3 bg-secondary/20 border-b border-border">
            <Link className="w-3.5 h-3.5 text-muted-foreground flex-shrink-0" />
            {editing ? (
              <>
                <input
                  ref={inputRef}
                  autoFocus
                  type="url"
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Paste a Loom or YouTube URL..."
                  className="flex-1 text-sm bg-transparent outline-none text-foreground placeholder:text-muted-foreground"
                />
                <button
                  onClick={handleSave}
                  disabled={!draft.trim()}
                  className="text-xs font-semibold text-primary hover:opacity-80 disabled:opacity-40 transition-opacity px-2"
                >
                  Embed
                </button>
              </>
            ) : (
              <>
                <span className="flex-1 text-sm text-muted-foreground truncate">{url}</span>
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

          {/* Video embed */}
          {embedUrl && !editing ? (
            <div className="relative w-full" style={{ paddingTop: "56.25%" }}>
              <iframe
                src={embedUrl}
                className="absolute inset-0 w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
                allowFullScreen
                title="Lesson video"
              />
            </div>
          ) : !embedUrl && !editing && url ? (
            <div className="px-5 py-6 text-center text-sm text-muted-foreground">
              Could not embed this URL. Only YouTube and Loom links are supported.
            </div>
          ) : editing && !draft ? (
            <div className="px-5 py-8 text-center space-y-2">
              <p className="text-sm text-muted-foreground">Paste a Loom or YouTube link above to embed the lesson video here.</p>
              <div className="flex items-center justify-center gap-4 mt-3 text-xs text-muted-foreground">
                <span className="bg-secondary px-2.5 py-1 rounded-md">youtube.com/watch?v=...</span>
                <span className="text-muted-foreground">or</span>
                <span className="bg-secondary px-2.5 py-1 rounded-md">loom.com/share/...</span>
              </div>
            </div>
          ) : null}
        </div>
      )}
    </div>
  );
}
