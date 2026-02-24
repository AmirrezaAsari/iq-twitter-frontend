// Email format (RFC 5322 simplified)
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Username: 2-30 chars, letters, numbers, underscore, hyphen (matches backend)
const USERNAME_REGEX = /^[a-zA-Z0-9_-]{2,30}$/;

// Password: at least 8 chars, one uppercase, one lowercase, one number (matches backend)
const PASSWORD_MIN_LENGTH = 8;
const PASSWORD_HAS_UPPER = /[A-Z]/;
const PASSWORD_HAS_LOWER = /[a-z]/;
const PASSWORD_HAS_NUMBER = /\d/;

export function validateEmail(value: string): string | null {
  if (!value.trim()) return "Email is required";
  if (!EMAIL_REGEX.test(value.trim())) return "Please enter a valid email address";
  return null;
}

export function validateUsername(value: string): string | null {
  if (!value.trim()) return "Username is required";
  if (value.length < 2) return "Username must be at least 2 characters";
  if (value.length > 30) return "Username must not exceed 30 characters";
  if (!USERNAME_REGEX.test(value)) return "Username can only contain letters, numbers, underscores and hyphens";
  return null;
}

export function validatePassword(value: string): string | null {
  if (!value) return "Password is required";
  if (value.length < PASSWORD_MIN_LENGTH) return "Password must be at least 8 characters";
  if (!PASSWORD_HAS_UPPER.test(value)) return "Password must contain at least one uppercase letter";
  if (!PASSWORD_HAS_LOWER.test(value)) return "Password must contain at least one lowercase letter";
  if (!PASSWORD_HAS_NUMBER.test(value)) return "Password must contain at least one number";
  return null;
}

export function getPasswordStrength(value: string): { score: number; label: string } {
  if (!value) return { score: 0, label: "" };
  let score = 0;
  if (value.length >= 8) score++;
  if (value.length >= 12) score++;
  if (PASSWORD_HAS_UPPER.test(value)) score++;
  if (PASSWORD_HAS_LOWER.test(value)) score++;
  if (PASSWORD_HAS_NUMBER.test(value)) score++;
  if (/[^A-Za-z0-9]/.test(value)) score++;
  const labels = ["", "Weak", "Fair", "Good", "Strong", "Very strong"];
  return { score, label: labels[score] ?? "" };
}
