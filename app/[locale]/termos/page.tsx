import { setRequestLocale } from 'next-intl/server';
import { localizedAlternates } from '@/lib/seo';

const content = {
  pt: {
    title: 'Termos de Utilização',
    intro: 'Ao utilizar este site, aceita estes termos de utilização e compromete-se a usar os conteúdos de forma lícita e responsável.',
    sections: [
      ['Conteúdo do site', 'Os conteúdos apresentados têm caráter informativo e podem ser alterados sem aviso prévio.'],
      ['Propriedade intelectual', 'Textos, marca, imagens e elementos visuais pertencem à ISLA Studio ou aos respetivos titulares.'],
      ['Pedidos de contacto', 'O envio de um formulário não cria automaticamente uma relação contratual. Qualquer proposta será confirmada por escrito.'],
      ['Limitação de responsabilidade', 'Procuramos manter o site disponível e correto, mas não garantimos ausência total de interrupções ou erros.'],
      ['Contacto', 'Para questões sobre estes termos, contacte hello@islastudio.pt.']
    ]
  },
  en: {
    title: 'Terms of Use',
    intro: 'By using this website, you accept these terms of use and agree to use the content lawfully and responsibly.',
    sections: [
      ['Website content', 'The content provided is for informational purposes and may be changed without prior notice.'],
      ['Intellectual property', 'Text, brand, images, and visual elements belong to ISLA Studio or their respective owners.'],
      ['Contact requests', 'Submitting a form does not automatically create a contractual relationship. Any proposal will be confirmed in writing.'],
      ['Limitation of liability', 'We aim to keep the website available and accurate, but we do not guarantee it will be free from interruptions or errors.'],
      ['Contact', 'For questions about these terms, contact hello@islastudio.pt.']
    ]
  }
};

export async function generateMetadata({ params }: { params: Promise<{ locale: 'pt' | 'en' }> }) {
  const { locale } = await params;
  const page = content[locale] ?? content.pt;

  return {
    title: `${page.title} | ISLA Studio`,
    description: page.intro,
    alternates: localizedAlternates(locale, 'termos')
  };
}

export default async function TermsPage({
  params
}: {
  params: Promise<{ locale: 'pt' | 'en' }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const page = content[locale] ?? content.pt;

  return (
    <main className="min-h-screen bg-slate-950 pt-32 pb-24 text-white">
      <div className="mx-auto max-w-4xl px-6">
        <h1 className="mb-6 text-4xl font-extrabold md:text-6xl">{page.title}</h1>
        <p className="mb-12 text-lg leading-8 text-slate-300">{page.intro}</p>
        <div className="space-y-8">
          {page.sections.map(([title, text]) => (
            <section key={title} className="border-t border-white/10 pt-6">
              <h2 className="mb-3 text-xl font-bold text-cyan-400">{title}</h2>
              <p className="leading-7 text-slate-300">{text}</p>
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}
