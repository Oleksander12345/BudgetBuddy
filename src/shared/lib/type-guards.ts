// src/shared/lib/type-guards.ts
import { FieldErrors } from "../types/api/errors";

export type UnknownRecord = Record<string, unknown>;

export function isRecord(v: unknown): v is UnknownRecord {
  return typeof v === "object" && v !== null;
}

export function hasKey<T extends string>(
  v: unknown,
  key: T
): v is UnknownRecord & Record<T, unknown> {
  return isRecord(v) && key in v;
}

export function isString(v: unknown): v is string {
  return typeof v === "string";
}

export function isFieldErrors(v: unknown): v is FieldErrors {
  if (!isRecord(v)) return false;
  return Object.values(v).every(
    (val) => typeof val === "string" || (Array.isArray(val) && val.every((x) => typeof x === "string"))
  );
}