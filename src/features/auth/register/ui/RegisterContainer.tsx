"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import React from "react";
import RegisterView from "./RegisterView";
import { useForm, useController } from "react-hook-form";
import { useRouter } from "next/navigation";
import { type RegisterFormValues, registerSchema } from "../model/schema";
import { makeRegisterOnSubmit, useRegisterMutation } from "../lib/hooks";

export default function RegisterContainer() {
  const router = useRouter();
  const { mutateAsync } = useRegisterMutation();
  const {
    control,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    mode: "onChange",
    defaultValues: { email: "", password: "", confirmPassword: "" },
  });

  const email = useController({ name: "email", control });
  const password = useController({ name: "password", control });
  const confirmPassword = useController({ name: "confirmPassword", control });

  const onSubmit = makeRegisterOnSubmit(mutateAsync, setError, () => {
    router.push("/dashboard");
  });
  const submit = handleSubmit(onSubmit);
  return (
    <div>
      <RegisterView
        email={email.field.value ?? ""}
        onEmailChange={email.field.onChange}
        password={password.field.value ?? ""}
        onPasswordChange={password.field.onChange}
        emailError={errors.email?.message ?? null}
        passwordError={errors.password?.message ?? null}
        confirmPassword={confirmPassword.field.value ?? ""}
        onConfirmPasswordChange={confirmPassword.field.onChange}
        confirmPasswordError={errors.confirmPassword?.message ?? null}
        onSubmit={submit}
        rootError={null}
      />
    </div>
  );
}
