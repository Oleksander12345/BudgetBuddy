// src/features/auth/ui/LoginView.tsx
import * as React from "react";
import { RegisterProps } from "../model/types";

export default function RegisterView({email, onEmailChange, password, confirmPassword, onPasswordChange, onConfirmPasswordChange, confirmPasswordError, emailError, passwordError, onSubmit}: RegisterProps): React.JSX.Element {
  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Карточка форми */}
        <div className="bg-slate-800/80 backdrop-blur rounded-2xl shadow-xl ring-1 ring-slate-700 p-6 sm:p-8">
          <h1 className="text-slate-200 text-2xl font-semibold tracking-tight">
            Create your account
          </h1>
          <p className="text-slate-400 text-sm mt-1">
            Join BudgetBuddy to track your finances.
          </p>

          <form className="mt-6 space-y-4"  onSubmit={onSubmit}>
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
                value={password}
                onChange={(e) => onPasswordChange(e.target.value)}
                placeholder="••••••••"
                className="h-11 rounded-lg bg-slate-700/60 text-slate-200 placeholder:text-slate-400
                           ring-1 ring-slate-600 focus:outline-none focus:ring-2 focus:ring-emerald-500
                           px-3 transition"
                required
                minLength={8}
              />
              {password ? <p className="mt-1 text-xs text-rose-600">{passwordError}</p> : null}

            </div>

            {/* Confirm password */}
            <div className="grid gap-2">
              <label htmlFor="confirm" className="text-slate-300 text-sm">
                Confirm password
              </label>
              <input
                id="confirm"
                value={confirmPassword}
                onChange={(e) => onConfirmPasswordChange(e.target.value)}
                type="password"
                placeholder="••••••••"
                className="h-11 rounded-lg bg-slate-700/60 text-slate-200 placeholder:text-slate-400
                           ring-1 ring-slate-600 focus:outline-none focus:ring-2 focus:ring-emerald-500
                           px-3 transition"
                required
                minLength={8}
              />
              {password ? <p className="mt-1 text-xs text-rose-600">{confirmPasswordError}</p> : null}
            </div>

            {/* Кнопка реєстрації */}
            <button
              type="submit"
              className="w-full h-11 rounded-lg bg-emerald-500 text-white font-medium
                         hover:bg-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-400
                         active:translate-y-px transition"
            >
              Create account
            </button>
          </form>

          {/* Лінк на логін */}
          <div className="mt-4 text-center">
            <span className="text-slate-400 text-sm">
              Already have an account?{" "}
            </span>
            <a
              href="/auth/login"
              className="text-emerald-400 hover:text-emerald-300 text-sm underline underline-offset-4"
            >
              Log in
            </a>
          </div>
        </div>

        {/* Футер */}
        <p className="text-slate-500 text-center text-xs mt-4">
          © {new Date().getFullYear()} BudgetBuddy
        </p>
      </div>
    </div>
  );
}
