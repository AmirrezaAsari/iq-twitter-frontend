"use client";

import { ProtectedRoute } from "@/components/auth/ProtectedRoute";

export default function IqTestPage() {
  return (
    <ProtectedRoute>
      <div>
        <h1 className="text-xl font-semibold mb-4 text-text">IQ Test</h1>
        <p className="text-text">IQ test content will go here.</p>
      </div>
    </ProtectedRoute>
  );
}
