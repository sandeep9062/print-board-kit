"use client";

import { Suspense } from "react";
import { AuthForm } from "@/components/AuthForm";

export default function AuthPage() {
  return (
    <div
      className="min-h-screen flex items-center justify-center p-4 bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage: "url('/auth-bg.jpg')",
      }}
    >

      {/* Content */}
      <div className="relative z-10">
        <Suspense fallback={<div className="text-white text-center">Loading...</div>}>
          <AuthForm />
        </Suspense>
      </div>
    </div>
  );
}
