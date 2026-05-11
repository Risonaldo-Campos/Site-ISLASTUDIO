import { setRequestLocale } from 'next-intl/server';
import { localizedAlternates } from '@/lib/seo';

const content = {
  pt: {
    title: 'Política de Privacidade',
    intro: 'A ISLA Studio respeita a sua privacidade e trata dados pessoais de forma transparente, segura e alinhada com o RGPD. Quando aplicável a titulares no Brasil, observamos também princípios compatíveis com a LGPD.',
    sections: [
      ['Responsável pelo tratamento', 'A entidade responsável pelo tratamento dos dados recolhidos através deste site é a ISLA Studio. Para questões relacionadas com privacidade ou exercício de direitos, contacte hello@islastudio.pt.'],
      ['Dados recolhidos', 'Podemos recolher nome, email, contacto telefónico/WhatsApp, tipo de projeto, mensagem enviada, preferências de cookies, dados técnicos básicos do pedido e informação necessária para responder ao contacto.'],
      ['Finalidades do tratamento', 'Usamos os dados para responder a pedidos de contacto, preparar propostas, prestar suporte pré-contratual, melhorar a segurança do site, medir desempenho mediante consentimento e cumprir obrigações legais.'],
      ['Base legal', 'O tratamento pode basear-se em diligências pré-contratuais quando pede orçamento, consentimento quando aceita cookies opcionais, interesse legítimo na segurança do site e cumprimento de obrigações legais quando aplicável.'],
      ['Subprocessadores', 'Podemos usar serviços de terceiros para operar o site e comunicações, como alojamento/deploy, Resend para envio de emails, Google Analytics apenas se consentido e outros fornecedores técnicos necessários. Estes serviços podem tratar dados segundo as suas próprias condições e acordos de proteção de dados.'],
      ['Cookies e analytics', 'Usamos cookies essenciais para funcionamento e preferências. Cookies de analytics só são ativados se aceitar essa categoria no banner de consentimento. Pode rejeitar cookies opcionais sem prejudicar o uso essencial do site e pode alterar a preferência no link Cookies no rodapé.'],
      ['Conservação', 'Mantemos pedidos de contacto apenas pelo tempo necessário para responder, acompanhar oportunidades comerciais e cumprir obrigações legais. Como referência operacional, contactos comerciais podem ser revistos e apagados quando deixarem de ser necessários.'],
      ['Segurança', 'Aplicamos validação e sanitização de formulários, proteção anti-spam, limitação de pedidos, headers de segurança, controlo de cookies opcionais e envio de dados apenas pelo servidor. Nenhuma medida é absoluta, mas procuramos reduzir riscos de acesso indevido, abuso e perda de dados.'],
      ['Direitos do titular', 'Pode pedir acesso, retificação, apagamento, limitação, portabilidade, oposição ao tratamento e retirada de consentimento quando aplicável. Também pode apresentar reclamação junto da autoridade de controlo competente. Para titulares abrangidos pela LGPD, podem aplicar-se direitos equivalentes, incluindo confirmação de tratamento, acesso, correção, eliminação e revogação de consentimento.'],
      ['Transferências internacionais', 'Alguns fornecedores tecnológicos podem processar dados fora do Espaço Económico Europeu. Quando aplicável, deverão existir mecanismos adequados, como cláusulas contratuais-tipo, decisões de adequação ou garantias equivalentes.'],
      ['Alterações', 'Esta política pode ser atualizada para refletir alterações técnicas, legais ou operacionais. A versão publicada nesta página é a versão em vigor.']
    ]
  },
  en: {
    title: 'Privacy Policy',
    intro: 'ISLA Studio respects your privacy and processes personal data transparently, securely and in line with the GDPR. Where applicable to individuals in Brazil, we also observe principles compatible with the LGPD.',
    sections: [
      ['Controller', 'The entity responsible for processing data collected through this website is ISLA Studio. For privacy questions or rights requests, contact hello@islastudio.pt.'],
      ['Data collected', 'We may collect name, email, phone/WhatsApp contact, project type, submitted message, cookie preferences, basic technical request data and information needed to respond to your enquiry.'],
      ['Purposes', 'We use data to respond to enquiries, prepare proposals, provide pre-contractual support, improve website security, measure performance with consent and comply with legal obligations.'],
      ['Legal basis', 'Processing may rely on pre-contractual steps when you request a quote, consent when you accept optional cookies, legitimate interest in website security and legal obligations where applicable.'],
      ['Subprocessors', 'We may use third-party services to operate the website and communications, such as hosting/deployment providers, Resend for email delivery, Google Analytics only with consent and other necessary technical providers. These services may process data under their own terms and data protection agreements.'],
      ['Cookies and analytics', 'We use essential cookies for operation and preferences. Analytics cookies are only activated if you accept that category in the consent banner. You can reject optional cookies without affecting essential website use and change your preference through the Cookies link in the footer.'],
      ['Retention', 'We keep contact requests only for as long as necessary to respond, follow commercial opportunities and comply with legal obligations. As an operational reference, commercial contacts may be reviewed and deleted when no longer needed.'],
      ['Security', 'We apply form validation and sanitization, anti-spam protection, request rate limiting, security headers, optional cookie controls and server-side email handling. No measure is absolute, but we aim to reduce risks of unauthorized access, abuse and data loss.'],
      ['Data subject rights', 'You may request access, rectification, erasure, restriction, portability, objection to processing and withdrawal of consent where applicable. You may also lodge a complaint with the competent supervisory authority. For individuals covered by the LGPD, equivalent rights may apply, including confirmation of processing, access, correction, deletion and withdrawal of consent.'],
      ['International transfers', 'Some technology providers may process data outside the European Economic Area. Where applicable, appropriate mechanisms such as standard contractual clauses, adequacy decisions or equivalent safeguards should apply.'],
      ['Changes', 'This policy may be updated to reflect technical, legal or operational changes. The version published on this page is the version in force.']
    ]
  }
};

export async function generateMetadata({ params }: { params: Promise<{ locale: 'pt' | 'en' }> }) {
  const { locale } = await params;
  const page = content[locale] ?? content.pt;

  return {
    title: `${page.title} | ISLA Studio`,
    description: page.intro,
    alternates: localizedAlternates(locale, 'privacidade')
  };
}

export default async function PrivacyPage({
  params
}: {
  params: Promise<{ locale: 'pt' | 'en' }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const page = content[locale] ?? content.pt;

  return (
    <main className="min-h-screen bg-slate-950 pt-32 pb-20 text-white">
      <div className="mx-auto max-w-4xl px-6">
        <h1 className="mb-6 text-4xl font-extrabold md:text-6xl">{page.title}</h1>
        <p className="mb-10 text-lg leading-8 text-slate-300">{page.intro}</p>
        <div className="space-y-7">
          {page.sections.map(([title, text]) => (
            <section key={title} className="border-t border-white/10 pt-5">
              <h2 className="mb-3 text-xl font-bold text-cyan-400">{title}</h2>
              <p className="leading-7 text-slate-300">{text}</p>
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}
