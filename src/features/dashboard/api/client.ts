import { incomeSchema, IncomeFormValues, expenseSchema, ExpenseFormValues } from "../model/schema";
import { ApiError, type FieldErrors, isFieldErrors } from "@/shared/types/api/errors";
import { isRecord, hasKey, isString } from "@/shared/lib/type-guards";
import { TransactionResponse } from "../model/types";

export async function addIncome(
    payload: IncomeFormValues,
    opts?: { signal?: AbortSignal }
): Promise<TransactionResponse> {
    const parsed = incomeSchema.safeParse(payload);
    if (!parsed.success) {
        const issue = parsed.error.issues[0];
        const where = issue?.path?.length ? issue.path.join(".") : "root";
        const err = new Error(
            `Invalid payload at ${where}: ${issue?.message}`
        ) as ApiError;
        err.status = 400;
        // Zod повертає Record<string, string[]>, що сумісно з FieldErrors
        err.fieldErrors = parsed.error.flatten().fieldErrors;
        throw err;
    }
    const res = await fetch("/api/transactions/income", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(payload),
        signal: opts?.signal,
    });
    if (!res.ok) {
        let body: unknown;
        try {
            body = await res.json();
        } catch (e) {
            console.warn("Failed to parse error JSON", e);
            body = undefined;
        }
        let message = `Income failed with status ${res.status}`;
        let fieldErrors: FieldErrors | undefined;
        if (hasKey(body, "error")) {
            const errorVal = body.error;
            if (isString(errorVal)) {
                message = errorVal;
            } else if (
                isRecord(errorVal) &&
                hasKey(errorVal, "fieldErrors") &&
                isFieldErrors(errorVal.fieldErrors)
            ) {
                fieldErrors = errorVal.fieldErrors;
                message = "Validation failed";
            }
        }

        const err: ApiError = Object.assign(new Error(message), {
            status: res.status,
            fieldErrors,
        });

        throw err;
    }
    const data = await res.json();
    return data as TransactionResponse;
}

export async function addExpense(
    payload: ExpenseFormValues,
    opts?: { signal?: AbortSignal }
): Promise<TransactionResponse> {
    const parsed = expenseSchema.safeParse(payload)
    if(!parsed.success) {
        const issue = parsed.error.issues[0];
        const where = issue?.path?.length ? issue.path.join(".") : "root";
        const err = new Error(
            `Invalid payload at ${where}: ${issue?.message}`
        ) as ApiError
        err.status = 400;
        err.fieldErrors = parsed.error.flatten().fieldErrors;
        throw err
    }

    const res = await fetch('/api/transactions/expense', {
        method: 'POST',
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        signal: opts?.signal,
    })
    if(!res.ok) {
        let body: unknown
        try {
            body = await res.json()
        } catch { /* empty */ }
        let message = `Expense failed with status ${res.status}`;
        let fieldErrors: FieldErrors | undefined
        if(hasKey(body, "error")) {
            const errorVal = body.error
            if(isString(errorVal)) {
                message = errorVal;
            } else if(
                isRecord(errorVal) &&
                hasKey(errorVal, "fieldErrors") &&
                isFieldErrors(errorVal.fieldErrors)
            ) {
                fieldErrors = errorVal.fieldErrors
                message = "Validation failed"; 
            }
        }

        const err: ApiError = Object.assign(new Error(message), {
            status: res.status,
            fieldErrors
        })
        
        throw err;
    }
    const data = await res.json();
    return data as TransactionResponse;
}


export async function getIncomes(opts?: { signal?: AbortSignal }): Promise<TransactionResponse[]> {
    const res = await fetch("/api/transactions/income?limit=5", {
        method: "GET",
        cache: "no-store",
        credentials: "include",
        signal: opts?.signal,
    });
    if(!res.ok) {
        let body: unknown
        try {
            body = await res.json()
        } catch(e) {
            console.warn("Failed to parse error JSON", e)
            body = undefined
        }
        let message = `Income failed with status ${res.status}`;
        let fieldErrors: FieldErrors | undefined
        if(hasKey(body, 'error')) {
            const errorVal = body.error
            if(isString(errorVal)) {
                message = errorVal
            } else if(
                isRecord(errorVal) &&
                hasKey(errorVal, 'fieldErrors') &&
                isFieldErrors(errorVal.fieldErrors)
            ) {
                fieldErrors = errorVal.fieldErrors;
                message = "Validation failed";
            }

        }
        const err: ApiError = Object.assign(new Error(message), {
            status: res.status,
            fieldErrors
        })
        throw err
    }

    const data = await res.json();
    return data as TransactionResponse[];
}

export async function getExpense(opts?: { signal?: AbortSignal }): Promise<TransactionResponse[]> {
    const res = await fetch("/api/transactions/expense?limit=5", {
        method: "GET",
        cache: "no-store",
        credentials: "include",
        signal: opts?.signal,
    });
    if(!res.ok) {
        let body: unknown
        try {
            body = await res.json()
        } catch(e) {
            console.warn("Failed to parse error JSON", e)
            body = undefined
        }
        let message = `Income failed with status ${res.status}`;
        let fieldErrors: FieldErrors | undefined
        if(hasKey(body, 'error')) {
            const errorVal = body.error
            if(isString(errorVal)) {
                message = errorVal
            } else if(
                isRecord(errorVal) &&
                hasKey(errorVal, 'fieldErrors') &&
                isFieldErrors(errorVal.fieldErrors)
            ) {
                fieldErrors = errorVal.fieldErrors;
                message = "Validation failed";
            }

        }
        const err: ApiError = Object.assign(new Error(message), {
            status: res.status,
            fieldErrors
        })
        throw err
    }

    const data = await res.json();
    return data as TransactionResponse[];
}

export async function getAllIncomes(opts?: { signal?: AbortSignal }): Promise<TransactionResponse[]> {
    const res = await fetch("/api/transactions/income", {
        method: "GET",
        cache: "no-store",
        credentials: "include",
        signal: opts?.signal,
    });
    if(!res.ok) {
        let body: unknown
        try {
            body = await res.json()
        } catch(e) {
            console.warn("Failed to parse error JSON", e)
            body = undefined
        }
        let message = `Income failed with status ${res.status}`;
        let fieldErrors: FieldErrors | undefined
        if(hasKey(body, 'error')) {
            const errorVal = body.error
            if(isString(errorVal)) {
                message = errorVal
            } else if(
                isRecord(errorVal) &&
                hasKey(errorVal, 'fieldErrors') &&
                isFieldErrors(errorVal.fieldErrors)
            ) {
                fieldErrors = errorVal.fieldErrors;
                message = "Validation failed";
            }

        }
        const err: ApiError = Object.assign(new Error(message), {
            status: res.status,
            fieldErrors
        })
        throw err
    }

    const data = await res.json();
    return data as TransactionResponse[];
}

export async function getAllExpense(opts?: { signal?: AbortSignal }): Promise<TransactionResponse[]> {
    const res = await fetch("/api/transactions/expense", {
        method: "GET",
        cache: "no-store",
        credentials: "include",
        signal: opts?.signal,
    });
    if(!res.ok) {
        let body: unknown
        try {
            body = await res.json()
        } catch(e) {
            console.warn("Failed to parse error JSON", e)
            body = undefined
        }
        let message = `Income failed with status ${res.status}`;
        let fieldErrors: FieldErrors | undefined
        if(hasKey(body, 'error')) {
            const errorVal = body.error
            if(isString(errorVal)) {
                message = errorVal
            } else if(
                isRecord(errorVal) &&
                hasKey(errorVal, 'fieldErrors') &&
                isFieldErrors(errorVal.fieldErrors)
            ) {
                fieldErrors = errorVal.fieldErrors;
                message = "Validation failed";
            }

        }
        const err: ApiError = Object.assign(new Error(message), {
            status: res.status,
            fieldErrors
        })
        throw err
    }

    const data = await res.json();
    return data as TransactionResponse[];
}