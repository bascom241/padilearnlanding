"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { loginUser } from "@/lib/authService";
import { useAuth } from "@/lib/AuthContext";
import { getApiErrorMessage } from "@/lib/getApiErrorMessage";
import { FormField, SubmitButton, ErrorText } from "@/app/components/FormField";

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAuth();
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError("");
    setIsLoading(true);
    try {
      const { accessToken, refreshToken } = await loginUser(formData);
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
      <h1 className="text-xl font-bold text-brand-ink">Welcome back</h1>
      <p className="mt-1 text-sm text-brand-muted">Log in to your Padilearn account.</p>

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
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
          value={formData.password}
          onChange={(e) => setFormData({ ...formData, password: e.target.value })}
        />
        <ErrorText>{error}</ErrorText>
        <SubmitButton type="submit" isLoading={isLoading}>
          Log in
        </SubmitButton>
      </form>

      <p className="mt-6 text-center text-sm text-brand-muted">
        Don&apos;t have an account?{" "}
        <Link href="/register" className="font-bold text-brand-ink">
          Sign up
        </Link>
      </p>
    </>
  );
}
