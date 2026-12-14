import { z } from "zod";

export const DEAL_STRUCTURES = [
  "Licencia API",
  "Cuenta Gestionada Performance Fee",
  "Adquisición Total",
  "Spin-Off Conjunto",
] as const;

export type DealStructure = (typeof DEAL_STRUCTURES)[number];

export const MAX_SELECTED_STARTUPS = 13;

export const dealInquirySchema = z.object({
  executive_name: z.string().trim().min(2, "Nombre requerido.").max(120),
  role: z.string().trim().min(2, "Cargo requerido.").max(120),
  email: z.string().trim().toLowerCase().max(254).pipe(z.email("Email inválido.")),
  selected_startups: z
    .array(z.string().trim().regex(/^[a-z0-9-]{2,64}$/, "Slug inválido."))
    .min(1, "Selecciona al menos una startup para el piloto.")
    .max(MAX_SELECTED_STARTUPS),
  preferred_deal_structure: z.enum(DEAL_STRUCTURES, "Selecciona un esquema comercial."),
  preferred_session_date: z
    .union([z.literal(""), z.string().trim().regex(/^\d{4}-\d{2}-\d{2}$/, "Fecha inválida.")])
    .optional()
    .transform((value) => (value ? value : undefined)),
  notes: z.string().trim().max(2000).optional().default(""),
});

export type DealInquiryInput = z.infer<typeof dealInquirySchema>;

export interface DealSubmitResult {
  success: boolean;
  error: string | null;
  fieldErrors?: Record<string, string>;
}
