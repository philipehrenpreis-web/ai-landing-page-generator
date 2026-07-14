"use client";

import { useState } from "react";
import GeneratorForm from "@/components/GeneratorForm";
import GeneratedLandingPage from "@/components/GeneratedLandingPage";
import type { LandingPageContent } from "@/lib/types";

export default function Home() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<LandingPageContent | null>(null);

  async function handleSubmit(description: string) {
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ description }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error ?? "Failed to generate landing page.");
      }

      setResult(data as LandingPageContent);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex flex-1 flex-col items-center gap-10 bg-zinc-50 px-6 py-16 dark:bg-black sm:px-10">
      <div className="flex w-full max-w-2xl flex-col items-center text-center">
        <h1 className="text-3xl font-semibold tracking-tight">
          Landing page generator
        </h1>
        <p className="mt-2 max-w-lg text-zinc-600 dark:text-zinc-400">
          Describe your startup and Claude will design and write a complete
          landing page for it.
        </p>
      </div>

      <GeneratorForm onSubmit={handleSubmit} loading={loading} />

      {loading && (
        <div className="flex items-center gap-2 text-sm text-zinc-600 dark:text-zinc-400">
          <span
            aria-hidden
            className="h-4 w-4 animate-spin rounded-full border-2 border-zinc-400 border-t-transparent"
          />
          Designing your landing page…
        </div>
      )}

      {error && (
        <div className="w-full max-w-2xl rounded-lg border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-800 dark:border-red-900 dark:bg-red-950 dark:text-red-300">
          {error}
        </div>
      )}

      {result && (
        <div className="w-full max-w-6xl">
          <GeneratedLandingPage content={result} />
        </div>
      )}
    </div>
  );
}
