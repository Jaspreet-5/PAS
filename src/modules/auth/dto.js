import { z } from "zod";

export const registerDTO = z.object({
    name: z.string({ error: "Name is required" })
        .trim()
        .min(2, "Name must contain at least 2 characters")
        .max(25, "Name cannot exceed 25 characters"),

    rollNo: z.string({ error: "Roll number is required" })
        .trim()
        .min(1, "Roll number cannot be empty"),

    email: z.string({ error: "Email is required" })
        .trim()
        .toLowerCase()
        .pipe(z.email({ error: "Invalid email address" })),

    password: z.string({ error: "Password is required" })
        .min(8, "Password must contain at least 8 characters")
});


