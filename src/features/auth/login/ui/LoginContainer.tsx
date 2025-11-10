"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import React from "react";
import LoginView from "./LoginView";
import { useForm, useController } from "react-hook-form";
import { useRouter } from "next/navigation";
import { type LoginFormValues, loginSchema } from "../model/schema";
import { makeLoginOnSubmit, useLoginMutation } from "../lib/hooks";

export default function LoginContainer() {
  const router = useRouter();
  const { mutateAsync } = useLoginMutation();
  const {
    control,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    mode: "onChange",
    defaultValues: { email: "", password: "" },
  });

  const email = useController({ name: "email", control });
  const password = useController({ name: "password", control });

  const onSubmit = handleSubmit(
    makeLoginOnSubmit(mutateAsync, setError, () => router.push("/"))
  );
  return (
    <div>
      <LoginView
        email={email.field.value ?? ""}
        onEmailChange={email.field.onChange}
        password={password.field.value ?? ""}
        onPasswordChange={password.field.onChange}
        emailError={errors.email?.message ?? null}
        passwordError={errors.password?.message ?? null}
        onSubmit={onSubmit}
        rootError={errors.root?.message ?? null}
      />
    </div>
  );
}
