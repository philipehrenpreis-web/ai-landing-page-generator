"use client";

import { useState } from "react";

export default function GeneratorForm({
  onSubmit,
  loading,
}: {
  onSubmit: (description: string) => void;
  loading: boolean;
}) {
  const [description, setDescription] = useState("");

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (description.trim().length > 0) {
          onSubmit(description.trim());
        }
      }}
      className="w-full max-w-2xl"
    >
      <label htmlFor="description" className="mb-2 block text-sm font-medium">
        Describe your startup or product
      </label>
      <textarea
        id="description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        placeholder="e.g. A tool that helps freelance designers send invoices and get paid faster, with automatic late-payment reminders."
        rows={5}
        maxLength={2000}
        required
        disabled={loading}
        className="w-full resize-none rounded-lg border border-zinc-300 bg-white px-4 py-3 text-base shadow-sm outline-none focus:border-zinc-500 focus:ring-1 focus:ring-zinc-500 disabled:opacity-60 dark:border-zinc-700 dark:bg-zinc-900"
      />
      <button
        type="submit"
        disabled={loading || description.trim().length === 0}
        className="mt-4 rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {loading ? "Generating…" : "Generate landing page"}
      </button>
    </form>
  );
}
