import { notFound } from 'next/navigation';
import { Link } from '@/navigation';
import { setRequestLocale } from 'next-intl/server';
import { localizedAlternates } from '@/lib/seo';

const servicePages = {
  'sites-para-restaurantes': {
    pt: {
      title: 'Sites para restaurantes e cafés',
      meta: 'Criamos sites para restaurantes com menu digital, reservas, WhatsApp, localização e SEO local.',
      eyebrow: 'Restauração',
      headline: 'Um site que transforma visitas em reservas, chamadas e pedidos pelo WhatsApp.',
      intro: 'O cliente decide rápido. Precisa ver o menu, perceber o ambiente, encontrar a localização e falar consigo sem esforço.',
      benefits: ['Menu digital fácil de atualizar', 'Botão de reservas e WhatsApp em destaque', 'Horários, localização e Google Maps', 'SEO local para aparecer melhor nas pesquisas'],
      included: ['Página inicial', 'Menu digital', 'Galeria', 'Reservas ou formulário', 'WhatsApp', 'SEO base', 'Publicação e suporte inicial'],
      faqs: [
        ['Posso atualizar o menu depois?', 'Sim. Podemos preparar uma estrutura simples para atualizar pratos, preços e horários.'],
        ['Dá para receber reservas?', 'Sim. Pode ser por formulário, WhatsApp ou integração com ferramenta externa.'],
        ['O site funciona bem no telemóvel?', 'Sim. A experiência mobile é prioridade, porque a maioria dos clientes pesquisa pelo telemóvel.']
      ]
    },
    en: {
      title: 'Websites for restaurants and cafes',
      meta: 'Restaurant websites with digital menu, bookings, WhatsApp, location and local SEO.',
      eyebrow: 'Restaurants',
      headline: 'A website that turns visits into bookings, calls and WhatsApp enquiries.',
      intro: 'Customers decide quickly. They need to see the menu, understand the place, find the location and contact you without friction.',
      benefits: ['Easy-to-update digital menu', 'Bookings and WhatsApp highlighted', 'Opening hours, location and Google Maps', 'Local SEO for better search visibility'],
      included: ['Homepage', 'Digital menu', 'Gallery', 'Bookings or form', 'WhatsApp', 'Basic SEO', 'Launch and initial support'],
      faqs: [
        ['Can I update the menu later?', 'Yes. We can prepare a simple structure to update dishes, prices and opening hours.'],
        ['Can I receive bookings?', 'Yes. Through a form, WhatsApp or an external booking tool.'],
        ['Does it work well on mobile?', 'Yes. Mobile experience is a priority because most customers search on their phone.']
      ]
    }
  },
  'lojas-online': {
    pt: {
      title: 'Lojas online e catálogos digitais',
      meta: 'Criamos lojas online e catálogos para vender produtos, receber pedidos e organizar vendas.',
      eyebrow: 'Comércio',
      headline: 'Venda online com uma loja clara, rápida e preparada para crescer.',
      intro: 'Uma boa loja online não é só bonita. Ela precisa organizar produtos, reduzir dúvidas e levar o cliente até à compra.',
      benefits: ['Catálogo organizado por categorias', 'Páginas de produto claras', 'Checkout e pagamentos quando necessário', 'Base preparada para campanhas e SEO'],
      included: ['Página inicial', 'Catálogo', 'Produtos', 'Carrinho ou pedido por WhatsApp', 'Pagamentos opcionais', 'SEO base', 'Suporte inicial'],
      faqs: [
        ['Preciso vender com pagamento online?', 'Não obrigatoriamente. Podemos começar com catálogo e pedidos por WhatsApp.'],
        ['Consigo gerir produtos?', 'Sim. Podemos criar uma solução com gestão simples de produtos.'],
        ['Serve para loja pequena?', 'Sim. A estrutura pode começar simples e crescer com o negócio.']
      ]
    },
    en: {
      title: 'Online stores and digital catalogues',
      meta: 'Online stores and catalogues to sell products, receive orders and organize sales.',
      eyebrow: 'Commerce',
      headline: 'Sell online with a clear, fast store prepared to grow.',
      intro: 'A good online store is not just beautiful. It needs to organize products, reduce doubts and guide customers to purchase.',
      benefits: ['Catalogue organized by category', 'Clear product pages', 'Checkout and payments when needed', 'Ready for campaigns and SEO'],
      included: ['Homepage', 'Catalogue', 'Products', 'Cart or WhatsApp orders', 'Optional payments', 'Basic SEO', 'Initial support'],
      faqs: [
        ['Do I need online payments?', 'Not necessarily. We can start with a catalogue and WhatsApp orders.'],
        ['Can I manage products?', 'Yes. We can build a simple product management solution.'],
        ['Does it work for a small shop?', 'Yes. The structure can start simple and grow with the business.']
      ]
    }
  },
  'sites-empresariais': {
    pt: {
      title: 'Sites empresariais profissionais',
      meta: 'Sites empresariais para apresentar serviços, gerar confiança e captar pedidos de orçamento.',
      eyebrow: 'Empresas',
      headline: 'Um site profissional para transmitir confiança e gerar contactos qualificados.',
      intro: 'Antes de pedir orçamento, o cliente avalia se a empresa parece séria. O site precisa explicar, provar e facilitar contacto.',
      benefits: ['Serviços apresentados com clareza', 'Formulários e CTAs estratégicos', 'Imagem profissional e consistente', 'Estrutura preparada para Google'],
      included: ['Página inicial', 'Serviços', 'Sobre', 'Contactos', 'Formulário', 'SEO base', 'Publicação e suporte inicial'],
      faqs: [
        ['Serve para empresas pequenas?', 'Sim. Uma presença clara pode aumentar muito a confiança no primeiro contacto.'],
        ['Inclui formulário?', 'Sim. O formulário pode enviar pedidos diretamente para o seu email.'],
        ['Podemos adicionar páginas depois?', 'Sim. A estrutura fica preparada para crescer.']
      ]
    },
    en: {
      title: 'Professional company websites',
      meta: 'Company websites to present services, build trust and capture quote requests.',
      eyebrow: 'Companies',
      headline: 'A professional website to build trust and generate qualified enquiries.',
      intro: 'Before requesting a quote, customers judge whether the company looks trustworthy. The website needs to explain, prove and make contact easy.',
      benefits: ['Services presented clearly', 'Strategic forms and CTAs', 'Professional and consistent image', 'Google-ready structure'],
      included: ['Homepage', 'Services', 'About', 'Contact', 'Form', 'Basic SEO', 'Launch and initial support'],
      faqs: [
        ['Is it suitable for small companies?', 'Yes. A clear presence can greatly increase trust at first contact.'],
        ['Does it include a form?', 'Yes. The form can send requests directly to your email.'],
        ['Can we add pages later?', 'Yes. The structure is prepared to grow.']
      ]
    }
  },
  'sistemas-de-gestao': {
    pt: {
      title: 'Sistemas de gestão à medida',
      meta: 'Sistemas de gestão, painéis internos e automações para restaurantes, lojas e empresas.',
      eyebrow: 'Operação',
      headline: 'Menos trabalho manual, mais controlo sobre pedidos, clientes, stock e processos.',
      intro: 'Quando folhas de cálculo e mensagens soltas já não chegam, um sistema à medida pode organizar a operação e poupar tempo.',
      benefits: ['Painéis internos personalizados', 'Gestão de pedidos, reservas ou stock', 'Automação de tarefas repetitivas', 'Relatórios simples para decisões melhores'],
      included: ['Diagnóstico', 'Mapa de funcionalidades', 'Painel de gestão', 'Autenticação', 'Base de dados', 'Testes', 'Suporte pós-lançamento'],
      faqs: [
        ['É necessário começar grande?', 'Não. O ideal é começar com uma primeira versão útil e evoluir por fases.'],
        ['Pode substituir Excel?', 'Sim, quando o processo já precisa de controlo, histórico e colaboração.'],
        ['Fazem integração com outras ferramentas?', 'Sim, avaliamos integrações caso a caso conforme a necessidade.']
      ]
    },
    en: {
      title: 'Custom management systems',
      meta: 'Management systems, internal dashboards and automations for restaurants, shops and companies.',
      eyebrow: 'Operations',
      headline: 'Less manual work, more control over orders, customers, stock and processes.',
      intro: 'When spreadsheets and scattered messages are no longer enough, a custom system can organize operations and save time.',
      benefits: ['Custom internal dashboards', 'Order, booking or stock management', 'Automation of repetitive tasks', 'Simple reports for better decisions'],
      included: ['Diagnosis', 'Feature map', 'Management dashboard', 'Authentication', 'Database', 'Testing', 'Post-launch support'],
      faqs: [
        ['Do we need to start big?', 'No. The ideal path is to start with a useful first version and evolve in phases.'],
        ['Can it replace Excel?', 'Yes, when the process needs control, history and collaboration.'],
        ['Do you integrate with other tools?', 'Yes, we evaluate integrations case by case depending on the need.']
      ]
    }
  }
} as const;

type ServiceSlug = keyof typeof servicePages;
type Locale = 'pt' | 'en';

export function generateStaticParams() {
  return (['pt', 'en'] as Locale[]).flatMap((locale) =>
    (Object.keys(servicePages) as ServiceSlug[]).map((service) => ({ locale, service }))
  );
}

export async function generateMetadata({
  params
}: {
  params: Promise<{ locale: Locale; service: ServiceSlug }>;
}) {
  const { locale, service } = await params;
  const page = servicePages[service]?.[locale];
  if (!page) return {};

  return {
    title: `${page.title} | ISLA Studio`,
    description: page.meta,
    alternates: localizedAlternates(locale, service)
  };
}

export default async function ServicePage({
  params
}: {
  params: Promise<{ locale: Locale; service: ServiceSlug }>;
}) {
  const { locale, service } = await params;
  setRequestLocale(locale);
  const page = servicePages[service]?.[locale];

  if (!page) notFound();

  return (
    <main className="min-h-screen bg-slate-950 pt-32 text-white">
      <section className="pb-16">
        <div className="mx-auto max-w-7xl px-6">
          <p className="mb-5 text-sm font-bold uppercase tracking-[0.28em] text-cyan-400">{page.eyebrow}</p>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div>
              <h1 className="mb-6 max-w-4xl text-4xl font-black leading-tight md:text-6xl">{page.headline}</h1>
              <p className="mb-8 max-w-3xl text-lg leading-8 text-slate-300">{page.intro}</p>
              <div className="flex flex-col gap-4 sm:flex-row">
                <Link href="/contacto" className="bg-cyan-500 px-8 py-4 text-center font-bold text-slate-950 transition-colors hover:bg-cyan-400">
                  {locale === 'pt' ? 'Pedir orçamento gratuito' : 'Request a free quote'}
                </Link>
                <Link href="/" className="border border-white/10 px-8 py-4 text-center font-bold text-white transition-colors hover:border-cyan-400/60">
                  {locale === 'pt' ? 'Ver todas as soluções' : 'View all solutions'}
                </Link>
              </div>
            </div>
            <div className="border border-white/10 bg-white/5 p-6">
              <p className="mb-6 text-xs font-bold uppercase tracking-[0.24em] text-cyan-400">
                {locale === 'pt' ? 'O que melhora' : 'What improves'}
              </p>
              <div className="space-y-4">
                {page.benefits.map((benefit) => (
                  <div key={benefit} className="flex gap-3 text-slate-200">
                    <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-cyan-400" />
                    <span>{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-white/5 bg-white/[0.03] py-14">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="mb-10 text-3xl font-bold md:text-4xl">{locale === 'pt' ? 'O que pode estar incluído' : 'What can be included'}</h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {page.included.map((item) => (
              <div key={item} className="border border-white/10 bg-slate-950 p-5 text-sm font-semibold text-slate-200">
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-4xl px-6">
          <h2 className="mb-10 text-3xl font-bold md:text-4xl">{locale === 'pt' ? 'Perguntas comuns' : 'Common questions'}</h2>
          <div className="space-y-6">
            {page.faqs.map(([question, answer]) => (
              <div key={question} className="border border-white/10 bg-white/5 p-6">
                <h3 className="mb-3 text-xl font-bold text-white">{question}</h3>
                <p className="leading-7 text-slate-300">{answer}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 border border-cyan-500/30 bg-cyan-500/10 p-6 text-center">
            <h2 className="mb-4 text-3xl font-bold">{locale === 'pt' ? 'Quer uma solução deste tipo?' : 'Want a solution like this?'}</h2>
            <p className="mx-auto mb-8 max-w-2xl text-slate-300">
              {locale === 'pt'
                ? 'Envie uma mensagem e explicamos o caminho mais simples para começar.'
                : 'Send a message and we will explain the simplest way to start.'}
            </p>
            <Link href="/contacto" className="inline-flex bg-white px-8 py-4 font-bold text-slate-950 transition-colors hover:bg-cyan-400">
              {locale === 'pt' ? 'Pedir orçamento gratuito' : 'Request a free quote'}
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
