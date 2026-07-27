"use client";

import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { verifyEmail } from "@/lib/authService";
import { useAuth } from "@/lib/AuthContext";
import { getApiErrorMessage } from "@/lib/getApiErrorMessage";
import { FormField, SubmitButton, ErrorText } from "@/app/components/FormField";

function VerifyForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const email = searchParams.get("email");
  const { login } = useAuth();

  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError("");
    setIsLoading(true);
    try {
      const { accessToken, refreshToken } = await verifyEmail(code);
      await login(accessToken, refreshToken);
      router.push("/dashboard");
    } catch (err) {
      setError(getApiErrorMessage(err));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <h1 className="text-xl font-bold text-brand-ink">Verify your email</h1>
      <p className="mt-1 text-sm text-brand-muted">
        Enter the 4-digit code we sent {email ? `to ${email}` : "to your inbox"}.
      </p>

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <FormField
          id="code"
          label="Verification code"
          required
          maxLength={4}
          inputMode="numeric"
          value={code}
          onChange={(e) => setCode(e.target.value)}
        />
        <ErrorText>{error}</ErrorText>
        <SubmitButton type="submit" isLoading={isLoading}>
          Verify
        </SubmitButton>
      </form>
    </>
  );
}

export default function VerifyPage() {
  return (
    <Suspense fallback={null}>
      <VerifyForm />
    </Suspense>
  );
}
