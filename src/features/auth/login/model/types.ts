export type LoginResponse = {
  id: string;
  email: string;
  createdAt: string;
};
export type LoginProps = {
  email: string;
  onEmailChange: (v: string) => void;
  password: string;
  onPasswordChange: (v: string) => void;

  emailError: string | null;
  passwordError: string | null;
  rootError: string | null;

  onSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
};