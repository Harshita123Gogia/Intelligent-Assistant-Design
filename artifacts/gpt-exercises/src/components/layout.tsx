import { ReactNode } from "react";
import { Link, useLocation } from "wouter";
import { BookOpen, CheckCircle, LayoutDashboard } from "lucide-react";
import { useGetProgress } from "@workspace/api-client-react";

export function Layout({ children }: { children: ReactNode }) {
  const [location] = useLocation();
  const { data: progress } = useGetProgress();

  const navItems = [
    { href: "/", label: "Dashboard", icon: LayoutDashboard },
    { href: "/exercise/1", label: "1. Purpose", icon: BookOpen },
    { href: "/exercise/2", label: "2. Role", icon: BookOpen },
    { href: "/exercise/3", label: "3. Scope & Input", icon: BookOpen },
    { href: "/exercise/4", label: "4. Output Format", icon: BookOpen },
  ];

  return (
    <div className="min-h-screen bg-background flex flex-col md:flex-row">
      <aside className="w-full md:w-64 border-r border-border bg-card p-6 flex flex-col gap-8 flex-shrink-0">
        <div className="flex flex-col gap-2">
          <h1 className="text-xl font-bold text-foreground tracking-tight">
            GPT Builder
          </h1>
          <p className="text-sm text-muted-foreground">
            From Idea to Assistant
          </p>
        </div>

        <nav className="flex flex-col gap-2 flex-grow">
          {navItems.map((item) => {
            const isActive = location === item.href;
            const isExercise = item.href.startsWith("/exercise/");
            const exNum = isExercise ? parseInt(item.href.split("/").pop() || "0", 10) : 0;
            const exProgress = progress?.byExercise?.find((e) => e.exerciseNumber === exNum);
            const isCompleted = exProgress && exProgress.completedFields === exProgress.totalFields && exProgress.totalFields > 0;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-3 py-2 rounded-md transition-colors ${
                  isActive
                    ? "bg-primary/10 text-primary font-medium"
                    : "text-muted-foreground hover:bg-secondary/50 hover:text-foreground"
                }`}
              >
                <item.icon className="w-4 h-4" />
                <span>{item.label}</span>
                {isCompleted && <CheckCircle className="w-4 h-4 ml-auto text-primary" />}
              </Link>
            );
          })}
        </nav>
        
        {progress && (
          <div className="pt-6 border-t border-border">
            <div className="flex items-center justify-between text-sm mb-2">
              <span className="text-muted-foreground font-medium">Progress</span>
              <span className="text-foreground font-bold">{Math.round(progress.completionPercent)}%</span>
            </div>
            <div className="h-2 w-full bg-secondary rounded-full overflow-hidden">
              <div 
                className="h-full bg-primary transition-all duration-500 ease-in-out" 
                style={{ width: `${progress.completionPercent}%` }}
              />
            </div>
          </div>
        )}
      </aside>

      <main className="flex-1 overflow-auto">
        <div className="max-w-4xl mx-auto p-6 md:p-12">
          {children}
        </div>
      </main>
    </div>
  );
}
