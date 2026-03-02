import { z } from "zod";

export const ForgotSchema = z.object({
    email: z.string()
        .min(1, "Email or Username is required")
        .email("Invalid email address"),
});

export type ForgotFormData = z.infer<typeof ForgotSchema>;
export default ForgotSchema;
