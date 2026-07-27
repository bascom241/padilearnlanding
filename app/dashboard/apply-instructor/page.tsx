"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { applyForInstructor } from "@/lib/instructorApplicationService";
import { getApiErrorMessage } from "@/lib/getApiErrorMessage";
import { FormTextarea, SubmitButton, ErrorText } from "@/app/components/FormField";

export default function ApplyInstructorPage() {
  const router = useRouter();
  const [motivation, setMotivation] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError("");
    setIsLoading(true);
    try {
      await applyForInstructor(motivation);
      router.push("/dashboard");
    } catch (err) {
      setError(getApiErrorMessage(err));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-lg rounded-2xl border border-brand-border bg-white p-8">
      <h1 className="text-xl font-bold text-brand-ink">Apply to become an instructor</h1>
      <p className="mt-1 text-sm text-brand-muted">
        Tell us what you&apos;d like to teach and why. An admin will review your application.
      </p>

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <FormTextarea
          id="motivation"
          label="Your motivation"
          required
          minLength={20}
          rows={6}
          value={motivation}
          onChange={(e) => setMotivation(e.target.value)}
          placeholder="What would you like to teach, and what makes you a good fit?"
        />
        <ErrorText>{error}</ErrorText>
        <SubmitButton type="submit" isLoading={isLoading}>
          Submit application
        </SubmitButton>
      </form>
    </div>
  );
}
