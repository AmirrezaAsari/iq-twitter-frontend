"use client";

import { ProtectedRoute } from "@/components/auth/ProtectedRoute";

export default function FeedPage() {
  return (
    <ProtectedRoute>
      <div>
        <h1 className="text-xl font-semibold mb-4 text-text">Feed</h1>
        <p className="text-text">Feed content will go here.</p>
      </div>
    </ProtectedRoute>
  );
}
