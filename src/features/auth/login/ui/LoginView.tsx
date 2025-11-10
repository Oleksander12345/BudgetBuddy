// src/features/auth/ui/LoginView.tsx
// Лише верстка (без логіки). TS strict.
import * as React from "react";
import { LoginProps } from "../model/types";

export default function LoginView({email, onEmailChange, password, onPasswordChange, emailError, passwordError, onSubmit}: LoginProps): React.JSX.Element {
  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Карточка форми */}
        <div className="bg-slate-800/80 backdrop-blur rounded-2xl shadow-xl ring-1 ring-slate-700 p-6 sm:p-8">
          <h1 className="text-slate-200 text-2xl font-semibold tracking-tight">
            Login to see your budget
          </h1>
          <p className="text-slate-400 text-sm mt-1">
            Enter your credentials to continue.
          </p>

          <form className="mt-6 space-y-4" onSubmit={onSubmit}>
            {/* Email */}
            <div className="grid gap-2">
              <label htmlFor="email" className="text-slate-300 text-sm">
                Email
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => onEmailChange(e.target.value)}
                placeholder="you@example.com"
                className="h-11 rounded-lg bg-slate-700/60 text-slate-200 placeholder:text-slate-400
                           ring-1 ring-slate-600 focus:outline-none focus:ring-2 focus:ring-emerald-500
                           px-3 transition"
                required
              />
              {email ? <p className="mt-1 text-xs text-rose-600">{emailError}</p> : null}
            </div>

            {/* Password */}
            <div className="grid gap-2">
              <label htmlFor="password" className="text-slate-300 text-sm">
                Password
              </label>
              <input
                id="password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => onPasswordChange(e.target.value)}
                className="h-11 rounded-lg bg-slate-700/60 text-slate-200 placeholder:text-slate-400
                           ring-1 ring-slate-600 focus:outline-none focus:ring-2 focus:ring-emerald-500
                           px-3 transition"
                required
              />
              {password ? <p className="mt-1 text-xs text-rose-600">{passwordError}</p> : null}
            </div>

            {/* Кнопка входу */}
            <button
              type="submit"
              className="w-full h-11 rounded-lg bg-emerald-500 text-white font-medium
                         hover:bg-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-400
                         active:translate-y-px transition"
            >
              Log in
            </button>
          </form>

          {/* Додатковий текст/лінк (необов'язково) */}
          <div className="mt-4 text-center">
            <span className="text-slate-400 text-sm">
              Don’t have an account?{" "}
            </span>
            <a
              href="/auth/register"
              className="text-emerald-400 hover:text-emerald-300 text-sm underline underline-offset-4"
            >
              Create one
            </a>
          </div>
        </div>

        {/* Малий підпис/бренд */}
        <p className="text-slate-500 text-center text-xs mt-4">
          © {new Date().getFullYear()} BudgetBuddy
        </p>
      </div>
    </div>
  );
}
