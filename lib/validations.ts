import { z } from 'zod';

const WHATSAPP_REGEX = /^\+[1-9][\d\s-]{7,20}$/;
const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
const NAME_REGEX = /^[\p{L}\p{M}\s'-]+$/u;

export const projectTypes = [
  'site-restaurante',
  'loja-online',
  'site-empresarial',
  'sistema-medida',
  'ainda-nao-sei'
] as const;

export const contactFormSchema = z.object({
  nome: z.string().min(2, 'Nome deve ter pelo menos 2 caracteres').max(100, 'Nome muito longo').regex(NAME_REGEX, 'Nome inválido'),
  email: z.string().email('Email inválido').regex(EMAIL_REGEX, 'Formato inválido').max(255),
  whatsapp: z.string().regex(WHATSAPP_REGEX, 'Formato: +351963318269').min(8).max(20),
  projectType: z.enum(projectTypes, { errorMap: () => ({ message: 'Escolha o tipo de projeto' }) }),
  mensagem: z.string().min(10, 'Mensagem muito curta').max(1000, 'Mensagem muito longa'),
  privacyAccepted: z.literal(true, { errorMap: () => ({ message: 'Aceite a Política de Privacidade' }) })
});

export type ContactFormData = z.infer<typeof contactFormSchema>;
export const validateContactForm = (data: unknown) => contactFormSchema.safeParse(data);
