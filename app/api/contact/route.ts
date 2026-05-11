import { NextRequest, NextResponse } from 'next/server';
import { validateContactForm } from '@/lib/validations';
import { sanitization, sanitizeFormData } from '@/lib/sanitization';

const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const MAX_BODY_BYTES = 20_000;
const rateLimitStore = new Map<string, { count: number; resetAt: number }>();

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

const jsonNoStore = (body: unknown, init?: ResponseInit) =>
  NextResponse.json(body, {
    ...init,
    headers: {
      'Cache-Control': 'no-store',
      ...init?.headers
    }
  });

export async function POST(request: NextRequest) {
  try {
    const contentLength = Number(request.headers.get('content-length') || 0);
    if (contentLength > MAX_BODY_BYTES) {
      return jsonNoStore({ error: 'Pedido demasiado grande' }, { status: 413 });
    }

    let body;
    try {
      body = await request.json();
    } catch {
      return jsonNoStore({ error: 'JSON inválido' }, { status: 400 });
    }

    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      return jsonNoStore({ error: 'Pedido inválido' }, { status: 400 });
    }

    const sanitizedData = sanitizeFormData(body as Record<string, unknown>);

    if (typeof sanitizedData.website === 'string' && sanitizedData.website.trim()) {
      return jsonNoStore({ error: 'Pedido inválido' }, { status: 400 });
    }

    const forwardedFor = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim();
    const ip = forwardedFor || request.headers.get('x-real-ip') || 'unknown';
    const now = Date.now();

    for (const [key, value] of rateLimitStore.entries()) {
      if (value.resetAt <= now) rateLimitStore.delete(key);
    }

    const currentLimit = rateLimitStore.get(ip);

    if (!currentLimit || currentLimit.resetAt <= now) {
      rateLimitStore.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    } else {
      currentLimit.count += 1;

      if (currentLimit.count > RATE_LIMIT_MAX_REQUESTS) {
        const retryAfter = Math.ceil((currentLimit.resetAt - now) / 1000);
        return jsonNoStore(
          { error: 'Muitos pedidos. Tente novamente mais tarde.' },
          { status: 429, headers: { 'Retry-After': String(retryAfter) } }
        );
      }
    }

    const validationResult = validateContactForm(sanitizedData);

    if (!validationResult.success) {
      return jsonNoStore({ error: 'Dados inválidos', details: validationResult.error.errors }, { status: 400 });
    }

    const { nome, email, whatsapp, projectType, mensagem } = validationResult.data;
    const resendApiKey = process.env.RESEND_API_KEY;
    const toEmail = process.env.CONTACT_TO_EMAIL || 'hello@islastudio.pt';
    const fromEmail = process.env.CONTACT_FROM_EMAIL || 'ISLA Studio <onboarding@resend.dev>';

    if (!resendApiKey || resendApiKey === 're_your_key_here') {
      console.error('RESEND_API_KEY is not configured');
      return jsonNoStore({ error: 'Serviço de email não configurado.' }, { status: 500 });
    }

    const safeNome = sanitization.sanitizeString(nome);
    const safeEmail = sanitization.sanitizeEmail(email);
    const safeWhatsapp = sanitization.sanitizePhone(whatsapp);
    const safeProjectType = sanitization.sanitizeString(projectType);
    const safeMensagem = sanitization.sanitizeMessage(mensagem);
    const submittedAt = new Date().toISOString();

    const emailResponse = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: safeEmail,
        subject: `Novo contacto ISLA Studio - ${safeNome}`,
        html: `
          <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #0f172a;">
            <h1 style="font-size: 22px;">Novo pedido de contacto</h1>
            <p><strong>Nome:</strong> ${escapeHtml(safeNome)}</p>
            <p><strong>Email:</strong> ${escapeHtml(safeEmail)}</p>
            <p><strong>WhatsApp:</strong> ${escapeHtml(safeWhatsapp)}</p>
            <p><strong>Tipo de projeto:</strong> ${escapeHtml(safeProjectType)}</p>
            <p><strong>Mensagem:</strong></p>
            <p style="white-space: pre-line;">${escapeHtml(safeMensagem)}</p>
            <hr style="border: 0; border-top: 1px solid #e2e8f0;" />
            <p style="font-size: 12px; color: #64748b;">Enviado em ${escapeHtml(submittedAt)}</p>
          </div>
        `
      })
    });

    if (!emailResponse.ok) {
      const details = await emailResponse.text();
      console.error('Resend email failed:', details);
      const devDetails = process.env.NODE_ENV !== 'production' ? { details } : {};
      return jsonNoStore({ error: 'Erro ao enviar email pela Resend', ...devDetails }, { status: 502 });
    }

    return jsonNoStore({ success: true, message: 'Mensagem enviada com sucesso' }, { status: 200 });
  } catch (error) {
    console.error('Contact route error:', error);
    return jsonNoStore({ error: 'Erro interno do servidor' }, { status: 500 });
  }
}

export async function GET() {
  return jsonNoStore({ error: 'Method not allowed' }, { status: 405, headers: { Allow: 'POST, OPTIONS' } });
}

export async function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: { Allow: 'POST, OPTIONS' } });
}
