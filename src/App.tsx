import { useState, type ComponentType, type ReactNode } from "react"
import {
  CalendarCheck,
  ChevronDown,
  Clock,
  HeartHandshake,
  MapPin,
  Menu,
  MessageCircle,
  Microscope,
  Phone,
  ShieldCheck,
  Sparkles,
  Star,
  Stethoscope,
  Syringe,
  UserRoundCheck,
} from "lucide-react"

type Icon = ComponentType<{ className?: string; strokeWidth?: number }>

type Service = {
  name: string
  description: string
  icon: Icon
}

type Feature = {
  title: string
  description: string
  icon: Icon
}

type GalleryImage = {
  title: string
  caption: string
  src: string
}

type Step = {
  title: string
  description: string
}

type Testimonial = {
  name: string
  service: string
  quote: string
}

type Faq = {
  question: string
  answer: string
}

const whatsappUrl =
  "https://wa.me/5500000000000?text=Ola%2C%20gostaria%20de%20agendar%20uma%20consulta%20na%20DermaTeste."

const mapUrl =
  "https://www.google.com/maps/search/?api=1&query=Av.%20Brigadeiro%20Faria%20Lima%201486%20Sao%20Paulo"

const navItems = [
  { label: "Especialidades", href: "#especialidades" },
  { label: "Sobre", href: "#sobre" },
  { label: "Estrutura", href: "#estrutura" },
  { label: "Localização", href: "#localizacao" },
]

const services: Service[] = [
  {
    name: "Consulta dermatológica",
    description: "Avaliação completa da pele, cabelos e unhas com orientação individualizada.",
    icon: Stethoscope,
  },
  {
    name: "Tratamento de acne",
    description: "Planos seguros para controle da acne, manchas e prevenção de cicatrizes.",
    icon: Sparkles,
  },
  {
    name: "Queda de cabelo",
    description: "Investigação clínica e acompanhamento para alopecias e afinamento capilar.",
    icon: Microscope,
  },
  {
    name: "Rejuvenescimento",
    description: "Procedimentos sutis para textura, firmeza e qualidade da pele.",
    icon: Syringe,
  },
  {
    name: "Avaliação de manchas",
    description: "Mapeamento, prevenção e cuidado com melasma, pintas e sinais de alerta.",
    icon: ShieldCheck,
  },
  {
    name: "Procedimentos estéticos",
    description: "Protocolos planejados com naturalidade, segurança e acompanhamento.",
    icon: HeartHandshake,
  },
]

const features: Feature[] = [
  {
    title: "Atendimento individualizado",
    description: "Consultas com escuta cuidadosa, histórico completo e plano de cuidado realista.",
    icon: UserRoundCheck,
  },
  {
    title: "Estrutura moderna",
    description: "Ambientes claros, privativos e preparados para procedimentos dermatológicos.",
    icon: Sparkles,
  },
  {
    title: "Localização acessível",
    description: "Próxima a vias principais, com estacionamento conveniado no mesmo quarteirão.",
    icon: MapPin,
  },
  {
    title: "Pós-consulta próximo",
    description: "Orientações claras após o atendimento e suporte da equipe pelo WhatsApp.",
    icon: MessageCircle,
  },
]

const gallery: GalleryImage[] = [
  {
    title: "Recepção",
    caption: "Ambiente acolhedor para chegada e confirmação do atendimento.",
    src: "/images/recepcao-clinica.png",
  },
  {
    title: "Consultório",
    caption: "Sala privativa para avaliação clínica e planejamento terapêutico.",
    src: "/images/sobre-dermatologista.png",
  },
  {
    title: "Procedimentos",
    caption: "Equipamentos atualizados e protocolos orientados por segurança.",
    src: "/images/consultorio-procedimentos.png",
  },
]

const steps: Step[] = [
  {
    title: "Solicite o agendamento",
    description: "Envie uma mensagem pelo WhatsApp com sua disponibilidade.",
  },
  {
    title: "Confirme o horário",
    description: "Nossa equipe retorna com opções, endereço e orientações iniciais.",
  },
  {
    title: "Compareça à avaliação",
    description: "A consulta é feita com tempo para ouvir queixas e avaliar necessidades.",
  },
  {
    title: "Receba seu plano",
    description: "Você sai com orientações claras, próximos passos e acompanhamento.",
  },
]

const testimonials: Testimonial[] = [
  {
    name: "M. Andrade",
    service: "Tratamento de acne",
    quote:
      "Fui atendida com calma e finalmente entendi o que fazia sentido para minha pele.",
  },
  {
    name: "R. Campos",
    service: "Consulta dermatológica",
    quote:
      "A clínica é organizada, pontual e a médica explica tudo de forma muito segura.",
  },
  {
    name: "L. Ferreira",
    service: "Rejuvenescimento",
    quote:
      "Gostei da abordagem natural. O plano foi construído aos poucos, sem exageros.",
  },
]

const faqs: Faq[] = [
  {
    question: "A clínica atende convênio?",
    answer:
      "O atendimento é particular. A equipe pode emitir recibo para solicitação de reembolso, quando aplicável ao plano do paciente.",
  },
  {
    question: "Preciso de encaminhamento?",
    answer:
      "Não. Você pode agendar diretamente uma consulta dermatológica ou avaliação estética.",
  },
  {
    question: "Como funciona o agendamento?",
    answer:
      "O agendamento é feito pelo WhatsApp. A equipe confirma horários disponíveis, valor da consulta e orientações de chegada.",
  },
  {
    question: "Quais formas de pagamento são aceitas?",
    answer:
      "São aceitos Pix, cartões de débito e crédito. Procedimentos podem ter condições específicas informadas na avaliação.",
  },
  {
    question: "Existe estacionamento?",
    answer:
      "Sim. Há estacionamento conveniado próximo ao prédio e vagas rotativas na região.",
  },
]

function App() {
  const [openFaq, setOpenFaq] = useState(0)
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <div className="min-h-screen bg-[#f7f3ed] text-slate-900">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/60 bg-[#f7f3ed]/90 backdrop-blur-xl">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
          <a href="#" className="flex items-center gap-3" aria-label="DermaTeste">
            <span className="flex size-11 items-center justify-center rounded-full bg-[#0f4c45] text-lg font-semibold text-white">
              DL
            </span>
            <span>
              <span className="block font-serif text-xl font-semibold leading-5 text-[#173d3a]">
                DermaTeste
              </span>
              <span className="text-xs font-medium uppercase tracking-[0.18em] text-slate-500">
                Dermatologia e estética
              </span>
            </span>
          </a>

          <nav className="hidden items-center gap-8 text-sm font-medium text-slate-700 lg:flex">
            {navItems.map((item) => (
              <a key={item.href} href={item.href} className="transition hover:text-[#0f4c45]">
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={whatsappUrl}
              className="hidden rounded-md bg-[#0f4c45] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#0b3d38] md:inline-flex"
              target="_blank"
              rel="noreferrer"
            >
              Agendar consulta
            </a>
            <button
              className="inline-flex size-11 items-center justify-center rounded-md border border-[#d8d0c5] text-[#173d3a] lg:hidden"
              aria-label="Abrir navegação"
              aria-expanded={isMenuOpen}
              onClick={() => setIsMenuOpen((isOpen) => !isOpen)}
            >
              <Menu className="size-5" />
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <nav className="border-t border-[#ded6ca] bg-[#f7f3ed] px-5 py-4 lg:hidden">
            <div className="mx-auto grid max-w-7xl gap-2 text-sm font-semibold text-[#173d3a]">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="rounded-md px-3 py-3 transition hover:bg-white"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.label}
                </a>
              ))}
            </div>
          </nav>
        )}
      </header>

      <main>
        <section className="relative overflow-hidden px-5 pb-20 pt-32 sm:px-8 lg:px-10 lg:pb-28 lg:pt-36">
          <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1fr_0.9fr]">
            <div>
              <p className="mb-5 inline-flex rounded-full border border-[#c9ded8] bg-white/70 px-4 py-2 text-xs font-bold uppercase tracking-[0.22em] text-[#0f4c45]">
                Dermatologia clínica e estética em São Paulo
              </p>
              <h1 className="max-w-3xl font-serif text-4xl font-semibold leading-[1.08] text-[#173d3a] sm:text-5xl lg:text-5xl">
                Cuidado médico para pele, cabelo e autoestima com naturalidade.
              </h1>
              <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-600">
                A DermaTeste une dermatologia baseada em evidências, escuta atenta
                e uma estrutura acolhedora para consultas, tratamentos e procedimentos.
              </p>

              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <a
                  href={whatsappUrl}
                  className="inline-flex items-center justify-center gap-2 rounded-md bg-[#0f4c45] px-6 py-4 text-sm font-bold text-white shadow-lg shadow-[#0f4c45]/15 transition hover:bg-[#0b3d38]"
                  target="_blank"
                  rel="noreferrer"
                >
                  <MessageCircle className="size-5" />
                  Agendar pelo WhatsApp
                </a>
                <a
                  href="#especialidades"
                  className="hidden items-center justify-center rounded-md border border-[#cfc7bc] bg-white/70 px-6 py-4 text-sm font-bold text-[#173d3a] transition hover:border-[#0f4c45] sm:inline-flex"
                >
                  Conhecer tratamentos
                </a>
              </div>

              <div className="mt-8 grid gap-4 text-sm text-slate-700 sm:grid-cols-3">
                <TrustItem icon={ShieldCheck} label="CRM-SP 000000" />
                <TrustItem icon={Star} label="4,9 de avaliação média" />
                <TrustItem icon={MapPin} label="Jardins, São Paulo" />
              </div>
            </div>

            <div className="relative">
              <img
                src="/images/hero-dermatologista.png"
                alt="Dermatologista sorrindo em consultório"
                className="aspect-[4/5] w-full rounded-[2rem] object-cover shadow-2xl shadow-slate-900/15"
              />
              <div className="absolute -bottom-6 left-5 right-5 rounded-2xl border border-white/70 bg-white/90 p-5 shadow-xl shadow-slate-900/10 backdrop-blur">
                <p className="text-sm font-semibold text-[#173d3a]">Atendimento particular</p>
                <p className="mt-1 text-sm leading-6 text-slate-600">
                  Consultas de segunda a sexta, das 8h às 19h, com confirmação pelo WhatsApp.
                </p>
              </div>
            </div>
          </div>
        </section>

        <Section id="especialidades" eyebrow="Especialidades" title="Tratamentos para necessidades reais da pele.">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <article key={service.name} className="rounded-lg border border-[#e5ded4] bg-white p-6">
                <service.icon className="size-7 text-[#0f4c45]" strokeWidth={1.8} />
                <h3 className="mt-5 text-xl font-semibold text-[#173d3a]">{service.name}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">{service.description}</p>
                <a href={whatsappUrl} className="mt-5 inline-flex text-sm font-bold text-[#0f4c45]">
                  Saiba mais
                </a>
              </article>
            ))}
          </div>
        </Section>

        <section id="sobre" className="bg-white px-5 py-20 sm:px-8 lg:px-10 lg:py-28">
          <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[0.9fr_1fr]">
            <img
              src="/images/sobre-dermatologista.png"
              alt="Dra. Marina Azevedo em atendimento dermatológico"
              className="aspect-[4/5] w-full rounded-[2rem] object-cover"
            />
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.22em] text-[#0f4c45]">
                Sobre a profissional
              </p>
              <h2 className="mt-4 font-serif text-4xl font-semibold leading-tight text-[#173d3a] sm:text-5xl">
                Dra. Marina Azevedo
              </h2>
              <p className="mt-5 text-lg leading-8 text-slate-600">
                Dermatologista pela Sociedade Brasileira de Dermatologia, com atuação em
                dermatologia clínica, queda capilar e estética facial de resultados naturais.
              </p>
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <Info label="Registro" value="CRM-SP 000000 | RQE 000000" />
                <Info label="Experiência" value="12 anos em dermatologia médica" />
                <Info label="Abordagem" value="Escuta, segurança e plano individual" />
                <Info label="Atendimento" value="Adultos e adolescentes" />
              </div>
            </div>
          </div>
        </section>

        <Section eyebrow="Diferenciais" title="Uma clínica pensada para acolher e orientar.">
          <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
            <div className="grid gap-4 sm:grid-cols-2">
              {features.map((feature) => (
                <article key={feature.title} className="rounded-lg bg-white p-6">
                  <feature.icon className="size-7 text-[#0f4c45]" strokeWidth={1.8} />
                  <h3 className="mt-5 text-lg font-semibold text-[#173d3a]">{feature.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">{feature.description}</p>
                </article>
              ))}
            </div>
            <img
              src="/images/recepcao-clinica.png"
              alt="Ambiente moderno de clínica dermatológica"
              className="h-full min-h-96 rounded-[2rem] object-cover"
            />
          </div>
        </Section>

        <Section id="estrutura" eyebrow="Estrutura" title="Ambientes claros, privativos e funcionais.">
          <div className="grid gap-5 lg:grid-cols-3">
            {gallery.map((image) => (
              <figure key={image.title} className="overflow-hidden rounded-2xl bg-white">
                <img src={image.src} alt={image.caption} className="aspect-[4/3] w-full object-cover" />
                <figcaption className="p-5">
                  <strong className="text-lg text-[#173d3a]">{image.title}</strong>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{image.caption}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </Section>

        <Section eyebrow="Como funciona" title="Do primeiro contato ao plano de tratamento.">
          <div className="grid gap-4 md:grid-cols-4">
            {steps.map((step, index) => (
              <article key={step.title} className="rounded-lg border border-[#e5ded4] bg-white p-6">
                <span className="flex size-10 items-center justify-center rounded-full bg-[#dcece7] text-sm font-bold text-[#0f4c45]">
                  {index + 1}
                </span>
                <h3 className="mt-5 text-lg font-semibold text-[#173d3a]">{step.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">{step.description}</p>
              </article>
            ))}
          </div>
        </Section>

        <section className="bg-[#173d3a] px-5 py-20 text-white sm:px-8 lg:px-10 lg:py-28">
          <div className="mx-auto max-w-7xl">
            <div className="max-w-2xl">
              <p className="text-sm font-bold uppercase tracking-[0.22em] text-[#b9dcd2]">
                Depoimentos
              </p>
              <h2 className="mt-4 font-serif text-4xl font-semibold leading-tight sm:text-5xl">
                Experiências curtas, humanas e tranquilas.
              </h2>
            </div>
            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {testimonials.map((testimonial) => (
                <article key={testimonial.name} className="rounded-lg bg-white/10 p-6 ring-1 ring-white/15">
                  <div className="flex gap-1 text-[#e6c98f]">
                    {Array.from({ length: 5 }).map((_, index) => (
                      <Star key={index} className="size-4 fill-current" />
                    ))}
                  </div>
                  <p className="mt-5 text-base leading-8 text-white/90">“{testimonial.quote}”</p>
                  <p className="mt-6 font-semibold">{testimonial.name}</p>
                  <p className="text-sm text-white/65">{testimonial.service}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <Section eyebrow="Dúvidas frequentes" title="Informações importantes antes da consulta.">
          <div className="mx-auto max-w-3xl divide-y divide-[#ded6ca] rounded-2xl bg-white px-5">
            {faqs.map((faq, index) => {
              const isOpen = openFaq === index

              return (
                <div key={faq.question}>
                  <button
                    className="flex w-full cursor-pointer items-center justify-between gap-4 py-6 text-left"
                    onClick={() => setOpenFaq(isOpen ? -1 : index)}
                    aria-expanded={isOpen}
                  >
                    <span className="font-semibold text-[#173d3a]">{faq.question}</span>
                    <ChevronDown
                      className={`size-5 shrink-0 text-[#0f4c45] transition-transform duration-300 ease-out ${isOpen ? "rotate-180" : ""}`}
                    />
                  </button>
                  <div
                    className={`grid transition-all duration-300 ease-out ${
                      isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="pb-6 text-sm leading-7 text-slate-600">{faq.answer}</p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </Section>

        <section id="localizacao" className="bg-white px-5 py-20 sm:px-8 lg:px-10 lg:py-28">
          <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.95fr_1.05fr]">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.22em] text-[#0f4c45]">
                Localização e contato
              </p>
              <h2 className="mt-4 font-serif text-4xl font-semibold leading-tight text-[#173d3a] sm:text-5xl">
                Fácil de chegar, simples de agendar.
              </h2>
              <div className="mt-8 space-y-4">
                <ContactLine icon={MapPin} text="Av. Brigadeiro Faria Lima, 1486 - Jardins, São Paulo" />
                <ContactLine icon={Clock} text="Segunda a sexta, das 8h às 19h" />
                <ContactLine icon={Phone} text="(00) 00000-0000" />
                <ContactLine icon={CalendarCheck} text="Agendamento confirmado pelo WhatsApp" />
              </div>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={whatsappUrl}
                  className="inline-flex items-center justify-center gap-2 rounded-md bg-[#0f4c45] px-6 py-4 text-sm font-bold text-white transition hover:bg-[#0b3d38]"
                  target="_blank"
                  rel="noreferrer"
                >
                  <MessageCircle className="size-5" />
                  Agendar pelo WhatsApp
                </a>
                <a
                  href={mapUrl}
                  className="inline-flex items-center justify-center rounded-md border border-[#cfc7bc] px-6 py-4 text-sm font-bold text-[#173d3a] transition hover:border-[#0f4c45]"
                  target="_blank"
                  rel="noreferrer"
                >
                  Abrir rota
                </a>
              </div>
            </div>
            <a
              href={mapUrl}
              target="_blank"
              rel="noreferrer"
              className="flex min-h-96 items-center justify-center rounded-[2rem] bg-[#e8ded0] p-8 text-center"
            >
              <span>
                <MapPin className="mx-auto size-12 text-[#0f4c45]" />
                <strong className="mt-5 block font-serif text-3xl text-[#173d3a]">
                  Jardins, São Paulo
                </strong>
                <span className="mt-3 block text-sm leading-7 text-slate-600">
                  Clique para abrir a rota no Google Maps.
                </span>
              </span>
            </a>
          </div>
        </section>

        <section id="agendamento" className="px-5 py-20 sm:px-8 lg:px-10">
          <div className="mx-auto max-w-7xl rounded-[2rem] bg-[#0f4c45] px-6 py-12 text-white sm:px-10 lg:px-14">
            <div className="grid items-center gap-8 lg:grid-cols-[1fr_auto]">
              <div>
                <h2 className="font-serif text-4xl font-semibold leading-tight sm:text-5xl">
                  Agende sua consulta e receba todas as orientações da equipe.
                </h2>
                <p className="mt-5 max-w-2xl text-base leading-8 text-white/75">
                  Converse pelo WhatsApp para confirmar horários, endereço e detalhes do primeiro atendimento.
                </p>
              </div>
              <a
                href={whatsappUrl}
                className="inline-flex items-center justify-center gap-2 rounded-md bg-white px-6 py-4 text-sm font-bold text-[#0f4c45] transition hover:bg-[#f7f3ed]"
                target="_blank"
                rel="noreferrer"
              >
                <MessageCircle className="size-5" />
                Agendar agora
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#ded6ca] px-5 py-10 pb-24 text-sm text-slate-600 sm:px-8 md:pb-10 lg:px-10">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-semibold text-[#173d3a]">DermaTeste Dermatologia</p>
          <p>
            Projeto fictício para portfólio. Clínica, profissional, depoimentos,
            registros e dados de contato são demonstrativos. As imagens utilizadas
            neste protótipo foram geradas por IA.
          </p>
        </div>
      </footer>

      <a
        href={whatsappUrl}
        className="fixed inset-x-4 bottom-4 z-50 inline-flex items-center justify-center gap-2 rounded-md bg-[#0f4c45] px-5 py-4 text-sm font-bold text-white shadow-2xl shadow-slate-900/25 md:hidden"
        target="_blank"
        rel="noreferrer"
      >
        <MessageCircle className="size-5" />
        Agendar consulta
      </a>
    </div>
  )
}

function Section({
  id,
  eyebrow,
  title,
  children,
}: {
  id?: string
  eyebrow: string
  title: string
  children: ReactNode
}) {
  return (
    <section id={id} className="px-5 py-20 sm:px-8 lg:px-10 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-[0.22em] text-[#0f4c45]">{eyebrow}</p>
          <h2 className="mt-4 font-serif text-4xl font-semibold leading-tight text-[#173d3a] sm:text-5xl">
            {title}
          </h2>
        </div>
        {children}
      </div>
    </section>
  )
}

function TrustItem({ icon: IconComponent, label }: { icon: Icon; label: string }) {
  return (
    <div className="flex items-center gap-3 rounded-lg border border-[#e2d9cd] bg-white/70 px-4 py-3">
      <IconComponent className="size-5 shrink-0 text-[#0f4c45]" strokeWidth={1.8} />
      <span>{label}</span>
    </div>
  )
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-[#e5ded4] bg-[#f7f3ed] p-5">
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">{label}</p>
      <p className="mt-2 font-semibold leading-7 text-[#173d3a]">{value}</p>
    </div>
  )
}

function ContactLine({ icon: IconComponent, text }: { icon: Icon; text: string }) {
  return (
    <p className="flex items-start gap-3 text-base leading-7 text-slate-600">
      <IconComponent className="mt-1 size-5 shrink-0 text-[#0f4c45]" strokeWidth={1.8} />
      <span>{text}</span>
    </p>
  )
}

export default App
