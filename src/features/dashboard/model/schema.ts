import {z} from 'zod';

export const incomeSchema = z.object({
    description: z.string(),
    category: z.enum(["groceries", "rent", "entertainment", "transport", "other"]),
    amount: z.number().positive("Amount must be greater than 0")
})


export const expenseSchema = z.object({
    description: z.string(),
    category: z.enum(["groceries", "rent", "entertainment", "transport", "other"]),
    amount: z.number().positive("Amount must be greater than 0")
})


export type IncomeFormValues = z.infer<typeof incomeSchema>;

export type ExpenseFormValues = z.infer<typeof expenseSchema>;