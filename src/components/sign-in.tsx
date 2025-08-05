"use client";

import { useCallback } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

import { AuthForm, FormProps } from "@/components/auth-form";
import { UrlPaths } from "@/shared/types/paths";

export const SignInComponent = () => {
  const router = useRouter();

  const handleSubmit = useCallback(
    async (formData: FormProps) => {
      const response = await fetch("/api/auth/sign-in", {
        method: "POST",
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        router.push(UrlPaths.Home);

        return;
      }

      const errorMessage =
        data?.error?.message || "Failed to sign-in. Please, try again!";

      toast.error(errorMessage);
    },
    [router]
  );

  return (
    <main className="flex min-h-svh flex-col items-center justify-center bg-muted p-6 md:p-10">
      <div className="w-full max-w-sm md:max-w-4xl">
        <AuthForm
          title="Welcome back"
          description="Login to your AI chatbot account"
          onSubmit={handleSubmit}
        />
      </div>
    </main>
  );
};
