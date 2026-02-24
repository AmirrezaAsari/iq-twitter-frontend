"use client";

import { useAuth } from "@/contexts/AuthContext";
import { api } from "@/lib/axios";
import { getApiErrorMessage } from "@/lib/auth-utils";
import {
  validateEmail,
  validateUsername,
  validatePassword,
  getPasswordStrength,
} from "@/lib/validation";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import {
  Button,
  Input,
  Card,
  CardHeader,
  CardTitle,
  CardContent,
} from "@/components/ui";

export default function RegisterPage() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<{
    username?: string;
    email?: string;
    password?: string;
  }>({});
  const [submitError, setSubmitError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { login } = useAuth();
  const router = useRouter();

  const passwordStrength = getPasswordStrength(password);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmitError("");

    const usernameError = validateUsername(username);
    const emailError = validateEmail(email);
    const passwordError = validatePassword(password);
    if (usernameError || emailError || passwordError) {
      setErrors({
        username: usernameError ?? undefined,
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
      }>("/auth/register", {
        username: username.trim(),
        email: email.trim(),
        password,
      });

      login(data.accessToken, {
        id: data.user.id,
        username: data.user.username,
        email: data.user.email,
      });
      router.push("/feed");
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
            <CardTitle className="text-2xl">Create account</CardTitle>
            <p className="text-gray-500 text-sm mt-1">
              Join IQ Twitter to get started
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
                label="Username"
                type="text"
                name="username"
                autoComplete="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                error={errors.username}
                placeholder="johndoe"
                disabled={isSubmitting}
              />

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

              <div>
                <Input
                  label="Password"
                  type="password"
                  name="password"
                  autoComplete="new-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  error={errors.password}
                  placeholder="••••••••"
                  disabled={isSubmitting}
                />
                {password && passwordStrength.label && (
                  <p
                    className={`mt-1 text-xs ${
                      passwordStrength.score >= 4
                        ? "text-success"
                        : passwordStrength.score >= 2
                          ? "text-text"
                          : "text-gray-500"
                    }`}
                  >
                    Strength: {passwordStrength.label}
                  </p>
                )}
              </div>

              <Button
                type="submit"
                variant="primary"
                fullWidth
                isLoading={isSubmitting}
                disabled={isSubmitting}
              >
                Register
              </Button>
            </form>

            <p className="mt-4 text-center text-text text-sm">
              Already have an account?{" "}
              <Link
                href="/login"
                className="font-medium text-primary hover:text-primary/80 transition-colors"
              >
                Log in
              </Link>
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
