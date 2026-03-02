import { z } from "zod";

export const LoginSchema = z.object({
    email: z.string()
        .min(1, "Email or Username is required")
        .email("Invalid email address"),
    password: z.string()
        .min(6, "Password must be at least 6 characters long"),
    rememberMe: z.boolean().optional().default(false),
});

export type LoginFormData = z.infer<typeof LoginSchema>;
export default LoginSchema;
