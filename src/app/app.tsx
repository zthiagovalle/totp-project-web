import { Clock, History, Loader2, Shield } from "lucide-react";
import { lazy, Suspense, useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const CodeGenerator = lazy(
  () => import("@/features/code-generator/code-generator"),
);
const CodeTimeline = lazy(
  () => import("@/features/code-generator/code-timeline"),
);
const HistoryChecker = lazy(
  () => import("@/features/history-checker/history-checker"),
);

function LoadingSpinner() {
  return (
    <div className="flex items-center justify-center py-16">
      <Loader2 className="size-8 animate-spin text-primary" />
    </div>
  );
}

function App() {
  const [secretKey, setSecretKey] = useState("");
  const [totpCode, setTotpCode] = useState("");

  return (
    <div className="relative flex min-h-screen flex-col items-center bg-dots">
      <div
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
        aria-hidden="true"
      >
        <div className="absolute -right-40 -top-40 size-96 rounded-full bg-primary/8 blur-3xl" />
        <div className="absolute -left-32 bottom-1/4 size-80 rounded-full bg-secondary/8 blur-3xl" />
      </div>

      <div className="relative z-10 flex w-full flex-col items-center gap-6 px-4 pt-8 pb-0 md:gap-8 md:px-6 md:pt-12">
        <header className="animate-fade-in flex flex-col items-center gap-3">
          <div className="flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-md md:size-12">
              <Shield className="size-5 md:size-6" />
            </div>
            <h1 className="text-2xl font-bold tracking-tight md:text-3xl">
              TOTP Tools
            </h1>
          </div>
          <p className="text-sm text-muted-foreground">
            Generate and verify time-based one-time passwords
          </p>
        </header>

        <Tabs
          defaultValue="code-generator"
          className="w-full max-w-2xl animate-fade-in"
          style={{ animationDelay: "0.1s" }}
        >
          <TabsList className="w-full rounded-xl bg-muted">
            <TabsTrigger value="code-generator" className="flex-1">
              <Clock className="size-4" data-icon="inline-start" />
              Code Generator
            </TabsTrigger>
            <TabsTrigger value="code-checker" className="flex-1">
              <History className="size-4" data-icon="inline-start" />
              History Checker
            </TabsTrigger>
          </TabsList>

          <TabsContent value="code-generator" className="pt-5 md:pt-6">
            <Suspense fallback={<LoadingSpinner />}>
              <div className="flex flex-col gap-6 md:gap-8">
                <CodeGenerator
                  secretKey={secretKey}
                  setSecretKey={setSecretKey}
                  setTotpCode={setTotpCode}
                />
                <CodeTimeline secretKey={secretKey} totpCode={totpCode} />
              </div>
            </Suspense>
          </TabsContent>
          <TabsContent value="code-checker" className="pt-5 md:pt-6">
            <Suspense fallback={<LoadingSpinner />}>
              <HistoryChecker />
            </Suspense>
          </TabsContent>
        </Tabs>
      </div>

      <footer className="relative z-10 mt-auto w-full py-6 text-center text-sm text-muted-foreground">
        <p>
          Built by{" "}
          <a
            href="https://www.linkedin.com/in/zthiagovalle/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-primary underline underline-offset-4 transition-colors hover:text-primary/80"
          >
            Thiago Valle
          </a>
          {". Source on "}
          <a
            href="https://github.com/zthiagovalle/totp-project-web"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-primary underline underline-offset-4 transition-colors hover:text-primary/80"
          >
            Github
          </a>
        </p>
      </footer>
    </div>
  );
}

export default App;
