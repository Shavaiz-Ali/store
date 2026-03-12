import { z } from 'zod';

export const envValidationSchema = z.object({
    PORT: z
        .string()
        .transform((val) => parseInt(val, 10))
        .default(3000),
    DATABASE_URL: z.string().nonempty(),
    JWT_SECRET: z.string().nonempty(),
    JWT_EXPIRES_IN: z.string().default('1d'),
});