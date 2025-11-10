"use client";

import * as React from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";

type NewCategoryPayload = {
  name: string;
  kind: "INCOME" | "EXPENSE";
};

type Props = {
  open: boolean;
  onClose: () => void;
  // ← оце ми повертаємо
  onSave?: (payload: NewCategoryPayload) => void;
};

export default function AddCategoryModal({ open, onClose, onSave }: Props) {
  const [mounted, setMounted] = React.useState(false);
  React.useEffect(() => setMounted(true), []);

  // esc
  React.useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  // lock scroll
  React.useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  const [name, setName] = React.useState("");
  const [kind, setKind] = React.useState<"INCOME" | "EXPENSE">("EXPENSE");

  // очищати при закритті
  React.useEffect(() => {
    if (!open) {
      setName("");
      setKind("EXPENSE");
    }
  }, [open]);

  if (!open || !mounted) return null;

  const submit: React.FormEventHandler<HTMLFormElement> = (e) => {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) return;
    // віддаємо назовні
    onSave?.({ name: trimmed, kind });
    onClose();
  };

  const content = (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="add-category-title"
      className="fixed inset-0 z-70 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px]" />

      <div
        className="relative z-71 w-full max-w-md rounded-2xl border border-white/10 bg-[linear-gradient(180deg,#0b0d10_0%,#0b0d10_85%,#0a0c0f_100%)] p-4 shadow-lg"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-6 flex items-start justify-between gap-4">
          <h2
            id="add-category-title"
            className="text-2xl font-semibold tracking-tight text-white"
          >
            Додати категорію
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="rounded-xl p-2 text-white/60 hover:bg-white/5 hover:text-white focus:outline-none focus:ring-2 focus:ring-white/20"
          >
            <X className="size-5" />
          </button>
        </div>

        <form className="space-y-5" onSubmit={submit}>
          <div className="space-y-2">
            <label className="block text-sm font-medium text-white/70">
              Назва категорії
            </label>
            <input
              autoFocus
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Напр. Продукти"
              className="h-11 w-full rounded-xl border border-white/10 bg-white/5 px-3 text-white outline-none ring-1 ring-transparent placeholder:text-white/30 focus:border-white/20 focus:ring-white/10"
            />
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-medium text-white/70">Тип</label>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setKind("EXPENSE")}
                className={[
                  "flex-1 rounded-xl border px-3 py-2 text-sm font-medium transition",
                  kind === "EXPENSE"
                    ? "border-red-400/60 bg-red-500/10 text-white"
                    : "border-white/10 bg-white/2 text-white/60 hover:bg-white/5",
                ].join(" ")}
              >
                Витрата
              </button>
              <button
                type="button"
                onClick={() => setKind("INCOME")}
                className={[
                  "flex-1 rounded-xl border px-3 py-2 text-sm font-medium transition",
                  kind === "INCOME"
                    ? "border-emerald-400/60 bg-emerald-500/10 text-white"
                    : "border-white/10 bg-white/2 text-white/60 hover:bg-white/5",
                ].join(" ")}
              >
                Дохід
              </button>
            </div>
          </div>

          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="h-10 rounded-xl border border-white/10 bg-white/3 px-4 text-sm font-semibold text-white/80 hover:bg-white/8"
            >
              Скасувати
            </button>
            <button
              type="submit"
              disabled={!name.trim()}
              className="h-10 rounded-xl bg-emerald-500 px-5 text-sm font-semibold text-black/90 hover:brightness-95 disabled:cursor-not-allowed disabled:opacity-60"
            >
              Зберегти
            </button>
          </div>
        </form>

        <div className="pointer-events-none absolute inset-0 rounded-3xl ring-1 ring-white/10" />
      </div>
    </div>
  );

  return createPortal(content, document.body);
}
