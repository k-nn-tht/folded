"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";

import { createImportJobAction } from "@/app/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const initialState = {
  error: ""
};

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <Button type="submit" className="w-full md:w-auto" disabled={pending}>
      {pending ? "Importing Reel..." : "Import Reel"}
    </Button>
  );
}

export function ImportForm() {
  const [state, formAction] = useActionState(createImportJobAction, initialState);

  return (
    <form action={formAction} className="space-y-4">
      <div className="flex flex-col gap-3 md:flex-row">
        <Input
          name="sourceUrl"
          type="url"
          placeholder="https://www.instagram.com/reel/..."
          aria-label="Instagram Reel URL"
          required
        />
        <SubmitButton />
      </div>
      <p className="text-sm text-slate">
        Mock mode is fully wired end to end. Swap providers later via `RECIPELENS_EXTRACTOR_PROVIDER`.
      </p>
      {state.error ? <p className="text-sm text-red-600">{state.error}</p> : null}
    </form>
  );
}
