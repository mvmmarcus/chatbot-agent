"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/tailwind-merge";
import React, { useCallback, useState } from "react";
import { UrlPaths } from "@/shared/types/paths";

export interface FormProps {
  email: string;
  password: string;
}

interface AuthFormProps {
  title: string;
  description: string;
  type?: "sign-in" | "sign-up";
  className?: string;
  onSubmit: (data: FormProps) => void;
}

export const AuthForm = ({
  className,
  title,
  description,
  type = "sign-in",
  onSubmit,
  ...props
}: AuthFormProps) => {
  const [formValues, setFormValues] = useState({
    email: "",
    password: "",
  });

  const isSignIn = type === "sign-in";

  const handleChangeFormValue = useCallback(
    (field: "email" | "password" | string, value: string) => {
      setFormValues((prevValues) => ({
        ...prevValues,
        [field]: value,
      }));
    },
    []
  );

  const handleSubmit = useCallback(
    (event: React.FormEvent) => {
      event.preventDefault();

      onSubmit(formValues);
    },
    [formValues, onSubmit]
  );

  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card className="overflow-hidden">
        <CardContent className="grid p-0 md:grid-cols-2">
          <form onSubmit={handleSubmit} className="p-6 md:p-8">
            <div className="flex flex-col gap-6">
              <div className="flex flex-col items-center text-center">
                <h1 className="text-2xl font-bold">{title}</h1>
                <p className="text-balance text-muted-foreground">
                  {description}
                </p>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  value={formValues.email}
                  name="email"
                  id="email"
                  type="email"
                  placeholder="m@example.com"
                  required
                  onChange={({ target }) =>
                    handleChangeFormValue(target.name, target.value)
                  }
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="password">Password</Label>
                <Input
                  value={formValues.password}
                  name="password"
                  id="password"
                  type="password"
                  required
                  minLength={8}
                  onChange={({ target }) =>
                    handleChangeFormValue(target.name, target.value)
                  }
                />
              </div>
              <Button type="submit" className="w-full">
                {isSignIn ? "Sign in" : "Sign up"}
              </Button>

              {isSignIn ? (
                <div className="text-center text-sm">
                  Don&apos;t have an account?{" "}
                  <a
                    href={UrlPaths.SignUp}
                    className="underline underline-offset-4"
                  >
                    Sign up
                  </a>
                </div>
              ) : (
                <div className="text-center text-sm">
                  Already have an account?{" "}
                  <a
                    href={UrlPaths.SignIn}
                    className="underline underline-offset-4"
                  >
                    Sign in
                  </a>
                </div>
              )}
            </div>
          </form>
          <div className="relative hidden bg-muted md:block">
            <Image
              width={380}
              height={500}
              src="/thumb.png"
              alt="Image"
              className="absolute inset-0 h-full w-full dark:brightness-[0.2] dark:grayscale"
            />
          </div>
        </CardContent>
      </Card>
      <div className="text-balance text-center text-xs text-muted-foreground [&_a]:underline [&_a]:underline-offset-4 hover:[&_a]:text-primary">
        By clicking continue, you agree to our <a href="#">Terms of Service</a>{" "}
        and <a href="#">Privacy Policy</a>.
      </div>
    </div>
  );
};
