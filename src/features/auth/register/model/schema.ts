import {z} from 'zod';

export const registerSchema = z.object({
    email: z.string().email().trim().transform((v) => v.toLowerCase()),
    password: z.string().min(8, "Password must be at least 8 characters"),
    confirmPassword: z.string().min(8)
})
.refine((data) => data.password === data.confirmPassword, {
    message: "Password error",
    path: ['confirmPassword'],
})


export type RegisterFormValues = z.infer<typeof registerSchema>;