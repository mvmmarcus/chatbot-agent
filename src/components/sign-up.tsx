"use client";

import { AuthForm, FormProps } from "@/components/auth-form";
import { UrlPaths } from "@/shared/types/paths";
import { useRouter } from "next/navigation";
import { useCallback } from "react";
import { toast } from "sonner";

export const SignUpComponent = () => {
  const router = useRouter();

  const handleSubmit = useCallback(
    async (formData: FormProps) => {
      const response = await fetch("/api/auth/sign-up", {
        method: "POST",
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        toast.success("Signed up successfully!");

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
          title="Sign up to continue"
          description="Create your AI chatbot account"
          type="sign-up"
          onSubmit={handleSubmit}
        />
      </div>
    </main>
  );
};
