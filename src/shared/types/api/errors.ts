import { isRecord, isString } from "../../lib/type-guards";

export type FieldErrors = Record<string, string | string[]>;

export type ApiError = Error & {
    status?: number;
    fieldErrors?: FieldErrors | undefined;
};

export function isFieldErrors(v: unknown): v is FieldErrors {
  if (!isRecord(v)) return false;
  return Object.values(v).every(
    (val) => isString(val) || (Array.isArray(val) && val.every(isString))
  );
}