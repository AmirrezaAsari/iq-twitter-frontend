"use client";

import { useAuth } from "@/contexts/AuthContext";
import { api } from "@/lib/axios";
import { getApiErrorMessage } from "@/lib/auth-utils";
import { validateEmail, validatePassword } from "@/lib/validation";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { FormEvent, Suspense, useState } from "react";
import { Button, Input, Card, CardHeader, CardTitle, CardContent, Spinner } from "@/components/ui";

function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
  const [submitError, setSubmitError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { login } = useAuth();
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectTo = searchParams.get("redirect") || "/feed";

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmitError("");

    const emailError = validateEmail(email);
    const passwordError = validatePassword(password);
    if (emailError || passwordError) {
      setErrors({
        email: emailError ?? undefined,
        password: passwordError ?? undefined,
      });
      return;
    }
    setErrors({});

    setIsSubmitting(true);
    try {
      const { data } = await api.post<{
        accessToken: string;
        user: { id: string; username: string; email?: string };
      }>("/auth/login", { email: email.trim(), password });

      login(data.accessToken, {
        id: data.user.id,
        username: data.user.username,
        email: data.user.email,
      });
      router.push(redirectTo);
    } catch (err) {
      setSubmitError(getApiErrorMessage(err));
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-3">
      <div className="w-full max-w-md">
        <Card variant="elevated" className="shadow-soft-lg">
          <CardHeader>
            <CardTitle className="text-2xl">Log in</CardTitle>
            <p className="text-gray-500 text-sm mt-1">
              Welcome back to IQ Twitter
            </p>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              {submitError && (
                <div
                  className="p-3 rounded-2xl bg-error/10 border border-error/20 text-error text-sm"
                  role="alert"
                >
                  {submitError}
                </div>
              )}

              <Input
                label="Email"
                type="email"
                name="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                error={errors.email}
                placeholder="you@example.com"
                disabled={isSubmitting}
              />

              <Input
                label="Password"
                type="password"
                name="password"
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                error={errors.password}
                placeholder="••••••••"
                disabled={isSubmitting}
              />

              <Button
                type="submit"
                variant="primary"
                fullWidth
                isLoading={isSubmitting}
                disabled={isSubmitting}
              >
                Log in
              </Button>
            </form>

            <p className="mt-4 text-center text-text text-sm">
              No account?{" "}
              <Link
                href="/register"
                className="font-medium text-primary hover:text-primary/80 transition-colors"
              >
                Register
              </Link>
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function LoginFallback() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-3">
      <div className="flex flex-col items-center gap-4">
        <Spinner className="h-10 w-10" />
        <p className="text-text text-sm">Loading...</p>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<LoginFallback />}>
      <LoginForm />
    </Suspense>
  );
}
