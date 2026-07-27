"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { registerUser } from "@/lib/authService";
import { getApiErrorMessage } from "@/lib/getApiErrorMessage";
import { FormField, SubmitButton, ErrorText } from "@/app/components/FormField";

export default function RegisterPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({ fullName: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError("");
    setIsLoading(true);
    try {
      await registerUser(formData);
      router.push(`/verify?email=${encodeURIComponent(formData.email)}`);
    } catch (err) {
      setError(getApiErrorMessage(err));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <h1 className="text-xl font-bold text-brand-ink">Create your account</h1>
      <p className="mt-1 text-sm text-brand-muted">
        Join Padilearn as a student — you can apply to become an instructor afterward.
      </p>

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <FormField
          id="fullName"
          label="Full name"
          required
          value={formData.fullName}
          onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
        />
        <FormField
          id="email"
          label="Email"
          type="email"
          required
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
        />
        <FormField
          id="password"
          label="Password"
          type="password"
          required
          minLength={6}
          value={formData.password}
          onChange={(e) => setFormData({ ...formData, password: e.target.value })}
        />
        <ErrorText>{error}</ErrorText>
        <SubmitButton type="submit" isLoading={isLoading}>
          Create account
        </SubmitButton>
      </form>

      <p className="mt-6 text-center text-sm text-brand-muted">
        Already have an account?{" "}
        <Link href="/login" className="font-bold text-brand-ink">
          Log in
        </Link>
      </p>
    </>
  );
}
