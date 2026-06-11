import { useState } from "react";
import { Trash2, AlertTriangle, X } from "lucide-react";

interface ResetDialogProps {
  onConfirm: () => void;
  isResetting: boolean;
}

export function ResetDialog({ onConfirm, isResetting }: ResetDialogProps) {
  const [open, setOpen] = useState(false);
  const [clearLocal, setClearLocal] = useState(true);

  const handleConfirm = () => {
    if (clearLocal) {
      try {
        localStorage.removeItem("gpt-workbook-video-url");
        localStorage.removeItem("gpt-workbook-github-url");
        localStorage.removeItem("gpt-workbook-submission-notes");
        localStorage.removeItem("gpt-workbook-github-open");
      } catch { /* ignore */ }
    }
    onConfirm();
    setOpen(false);
  };

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-destructive transition-colors px-2 py-1 rounded-md hover:bg-destructive/10"
      >
        <Trash2 className="w-3 h-3" />
        Reset workbook
      </button>

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            onClick={() => !isResetting && setOpen(false)}
          />

          {/* Dialog */}
          <div className="relative bg-background border border-border rounded-2xl shadow-2xl w-full max-w-md p-6 space-y-5">
            {/* Close */}
            <button
              onClick={() => setOpen(false)}
              disabled={isResetting}
              className="absolute top-4 right-4 text-muted-foreground hover:text-foreground transition-colors disabled:opacity-40"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Icon + title */}
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-destructive/10 flex items-center justify-center">
                <AlertTriangle className="w-5 h-5 text-destructive" />
              </div>
              <div>
                <h2 className="font-bold text-foreground text-base">Reset workbook?</h2>
                <p className="text-sm text-muted-foreground mt-1 leading-relaxed">
                  This will permanently delete all 17 exercise answers saved in the database. You cannot undo this.
                </p>
              </div>
            </div>

            {/* Option */}
            <label className="flex items-start gap-3 cursor-pointer group">
              <div className="relative mt-0.5">
                <input
                  type="checkbox"
                  checked={clearLocal}
                  onChange={(e) => setClearLocal(e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-4 h-4 rounded border border-border bg-background peer-checked:bg-primary peer-checked:border-primary transition-colors flex items-center justify-center">
                  {clearLocal && (
                    <svg className="w-2.5 h-2.5 text-primary-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  )}
                </div>
              </div>
              <div>
                <p className="text-sm font-medium text-foreground">Also clear video, GitHub &amp; notes</p>
                <p className="text-xs text-muted-foreground mt-0.5">Removes your Lesson Video link, GitHub repo link, and submission notes too.</p>
              </div>
            </label>

            {/* Actions */}
            <div className="flex items-center justify-end gap-3 pt-1">
              <button
                onClick={() => setOpen(false)}
                disabled={isResetting}
                className="text-sm font-medium text-muted-foreground hover:text-foreground px-4 py-2 rounded-lg hover:bg-secondary transition-colors disabled:opacity-40"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirm}
                disabled={isResetting}
                className="flex items-center gap-2 text-sm font-semibold bg-destructive text-destructive-foreground hover:opacity-90 transition-opacity px-4 py-2 rounded-lg disabled:opacity-60"
              >
                {isResetting ? (
                  <>
                    <span className="w-3.5 h-3.5 rounded-full border-2 border-destructive-foreground border-t-transparent animate-spin" />
                    Resetting…
                  </>
                ) : (
                  <>
                    <Trash2 className="w-3.5 h-3.5" />
                    Yes, reset everything
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
