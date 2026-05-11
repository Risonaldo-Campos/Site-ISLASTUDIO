const CONTROL_CHARS = /[\u0000-\u001F\u007F]/g;
const HTML_CHARS = /[<>"'&]/g;
const HTML_REPLACEMENTS: Record<string, string> = {
  '<': '',
  '>': '',
  '"': '',
  "'": '',
  '&': 'and'
};

export const sanitization = {
  sanitizeString: (input: string): string =>
    typeof input === 'string'
      ? input
          .replace(CONTROL_CHARS, ' ')
          .replace(HTML_CHARS, (char) => HTML_REPLACEMENTS[char] ?? '')
          .replace(/\s+/g, ' ')
          .trim()
      : '',
  sanitizeEmail: (email: string): string => email.toLowerCase().trim().replace(/[<>"'&]/g, ''),
  sanitizePhone: (phone: string): string => phone.replace(/[^\d+]/g, ''),
  sanitizeMessage: (input: string): string =>
    typeof input === 'string'
      ? input
          .replace(CONTROL_CHARS, '\n')
          .replace(HTML_CHARS, (char) => HTML_REPLACEMENTS[char] ?? '')
          .replace(/\n{3,}/g, '\n\n')
          .trim()
      : '',
};

export const sanitizeFormData = (data: Record<string, unknown>): Record<string, unknown> => {
  const out: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(data)) {
    const ck = sanitization.sanitizeString(k);
    out[ck] = typeof v === 'string' ? sanitization.sanitizeString(v) : v;
  }
  return out;
};
