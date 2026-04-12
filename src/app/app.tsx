import { Clock, History, Loader2 } from "lucide-react";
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
    <div className="flex items-center justify-center py-12">
      <Loader2 className="size-8 animate-spin text-muted-foreground" />
    </div>
  );
}

function App() {
  const [secretKey, setSecretKey] = useState("");
  const [totpCode, setTotpCode] = useState("");

  return (
    <div className="flex min-h-screen flex-col items-center gap-6 pt-4 pb-0 md:gap-8 md:pt-8">
      <h1 className="text-2xl font-semibold text-foreground md:text-3xl">
        TOTP Tools
      </h1>

      <Tabs defaultValue="code-generator" className="w-[95%] md:w-[80%]">
        <TabsList variant="line" className="w-full">
          <TabsTrigger value="code-generator" className="flex-1">
            <Clock className="size-4" data-icon="inline-start" />
            Code Generator
          </TabsTrigger>
          <TabsTrigger value="code-checker" className="flex-1">
            <History className="size-4" data-icon="inline-start" />
            History Checker
          </TabsTrigger>
        </TabsList>

        <TabsContent value="code-generator" className="pt-4 md:pt-6">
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
        <TabsContent value="code-checker" className="pt-4 md:pt-6">
          <Suspense fallback={<LoadingSpinner />}>
            <HistoryChecker />
          </Suspense>
        </TabsContent>
      </Tabs>

      <footer className="mt-auto w-full bg-muted py-4 text-center text-sm text-muted-foreground">
        <p>
          Built by{" "}
          <a
            href="https://www.linkedin.com/in/zthiagovalle/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary underline underline-offset-4 hover:text-primary/80"
          >
            Thiago Valle
          </a>
          {". Source on "}
          <a
            href="https://github.com/zthiagovalle/totp-project-web"
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary underline underline-offset-4 hover:text-primary/80"
          >
            Github.
          </a>
        </p>
      </footer>
    </div>
  );
}

export default App;
