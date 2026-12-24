import {z} from "zod"


export const registerSchema = z.object({
    name: z.string()
    .trim()
    .min(3, "Name is too Short!")
    .max(25, "Name too long!"),

    rollNo: z.string()
    .trim()
    .min(1, "Roll number is requied!"),

    email: z.email()
    .trim()
    .lowercase()
    .email("invalid email address"),

    password: z.string()
    .min(8, "Password must contain 8 characters")

})