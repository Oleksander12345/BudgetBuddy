//  src\features\auth\register\model\types.ts
export type RegisterResponse = {
  id: string;
  email: string;
  createdAt: string;
};

export type RegisterProps = {
  email: string;
  onEmailChange: (v: string) => void;
  password: string;
  onPasswordChange: (v: string) => void;
  confirmPassword: string;
  onConfirmPasswordChange: (v: string) => void;

  emailError: string | null;
  confirmPasswordError: string | null;
  passwordError: string | null;
  rootError: string | null;

  onSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
};