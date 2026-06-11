"use client";

import { useState, useEffect } from "react";
import {
  Instagram,
  Calendar,
  Star,
  ChevronDown,
  ChevronUp,
  Sparkles,
  Eye,
  Brush,
  Heart,
  Shield,
  CheckCircle,
  Gem,
  Leaf,
  UserCheck,
  Menu,
  X,
  ArrowRight,
  MapPin,
  Clock,
} from "lucide-react";

const BOOKING_URL = "https://SITE-DE-AGENDAMENTO-AQUI.com";
const INSTAGRAM_URL = "https://instagram.com/kemylly_beauty";

// ── Design tokens ─────────────────────────────────────────────────────────────
const C = {
  nude:       "#F7EFEA",
  nudeRose:   "#E8D2C5",
  rose:       "#C9A493",
  roseDeep:   "#A87868",
  brownLight: "#6B4F45",
  brown:      "#2C211D",
  dark:       "#1A1210",
  white:      "#FFFFFF",
  gold:       "#C7A66A",
  goldLight:  "#E2C99A",
};

// ── Atoms ─────────────────────────────────────────────────────────────────────
function Pill({ children }: { children: React.ReactNode }) {
  return (
    <span
      className="inline-block text-[10px] tracking-[0.22em] uppercase font-bold mb-4 px-4 py-1.5 rounded-full"
      style={{ background: `${C.rose}28`, color: C.roseDeep, letterSpacing: "0.2em" }}
    >
      {children}
    </span>
  );
}

function Divider() {
  return (
    <div className="flex items-center justify-center gap-3 my-5">
      <div className="h-px w-10" style={{ background: `linear-gradient(to right, transparent, ${C.gold})` }} />
      <Sparkles size={12} style={{ color: C.gold }} />
      <div className="h-px w-10" style={{ background: `linear-gradient(to left, transparent, ${C.gold})` }} />
    </div>
  );
}

function BtnGold({ href, children, full = false }: { href: string; children: React.ReactNode; full?: boolean }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full font-semibold text-[13px] tracking-wide transition-all duration-300 hover:brightness-110 hover:shadow-2xl active:scale-95 ${full ? "w-full" : ""}`}
      style={{
        background: `linear-gradient(135deg, ${C.gold} 0%, ${C.roseDeep} 100%)`,
        color: C.white,
        boxShadow: `0 4px 24px ${C.gold}50`,
        letterSpacing: "0.06em",
      }}
    >
      {children}
    </a>
  );
}

function BtnGhost({ href, children, dark = false }: { href: string; children: React.ReactNode; dark?: boolean }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full font-semibold text-[13px] tracking-wide transition-all duration-300 hover:scale-105 active:scale-95"
      style={{
        border: `1.5px solid ${dark ? C.goldLight + "60" : C.brownLight + "55"}`,
        color: dark ? C.goldLight : C.brownLight,
        letterSpacing: "0.06em",
      }}
    >
      {children}
    </a>
  );
}

// ── 1. Header ─────────────────────────────────────────────────────────────────
function Header() {
  const [open, setOpen]       = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const links = [
    { label: "Serviços",   href: "#servicos"   },
    { label: "Sobre",      href: "#sobre"       },
    { label: "Resultados", href: "#resultados"  },
    { label: "Dúvidas",    href: "#faq"         },
  ];

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background: scrolled ? `${C.nude}f2` : "transparent",
        backdropFilter: scrolled ? "blur(16px)" : "none",
        borderBottom: scrolled ? `1px solid ${C.nudeRose}88` : "1px solid transparent",
      }}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
        {/* Logo */}
        <a href="#inicio" className="flex items-center gap-2 shrink-0">
          <Sparkles size={15} style={{ color: C.gold }} />
          <span
            className="text-[17px] font-bold tracking-wide"
            style={{ color: scrolled ? C.brown : C.white, fontFamily: "'Georgia', serif", transition: "color 0.3s" }}
          >
            Kemylly Beauty
          </span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-7">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className="text-[13px] font-medium tracking-wide transition-all hover:opacity-60"
              style={{ color: scrolled ? C.brownLight : `${C.nudeRose}dd` }}
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-[13px] font-semibold transition-all hover:brightness-110 hover:shadow-lg"
            style={{
              background: `linear-gradient(135deg, ${C.gold}, ${C.roseDeep})`,
              color: C.white,
            }}
          >
            <Calendar size={13} />
            Agendar online
          </a>
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden p-2 rounded-lg transition-colors"
            style={{ color: scrolled ? C.brown : C.white }}
            aria-label="Menu"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div
          className="md:hidden border-t"
          style={{ background: C.nude, borderColor: C.nudeRose }}
        >
          <div className="max-w-6xl mx-auto px-5 py-6 flex flex-col gap-1">
            {links.map((l) => (
              <a
                key={l.label}
                href={l.href}
                onClick={() => setOpen(false)}
                className="py-3 text-[15px] font-medium border-b transition-opacity hover:opacity-60"
                style={{ color: C.brownLight, borderColor: `${C.nudeRose}60` }}
              >
                {l.label}
              </a>
            ))}
            <div className="pt-4">
              <BtnGold href={BOOKING_URL} full>
                <Calendar size={14} />
                Agendar online
              </BtnGold>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

// ── 2. Hero ───────────────────────────────────────────────────────────────────
function Hero() {
  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{ background: C.dark }}
    >
      {/* Layered background */}
      <div
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(ellipse 80% 60% at 70% 40%, ${C.rose}18 0%, transparent 60%),
            radial-gradient(ellipse 60% 80% at 20% 70%, ${C.gold}10 0%, transparent 55%),
            linear-gradient(150deg, ${C.dark} 0%, #231815 50%, #1e1512 100%)
          `,
        }}
      />

      {/* Diagonal accent strip */}
      <div
        className="absolute right-0 top-0 h-full w-[45%] hidden lg:block"
        style={{
          background: `linear-gradient(160deg, ${C.nudeRose}18 0%, ${C.rose}12 40%, transparent 80%)`,
          clipPath: "polygon(15% 0, 100% 0, 100% 100%, 0% 100%)",
        }}
      />

      {/* Fine grain texture overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          backgroundSize: "200px",
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 w-full pt-24 pb-20 grid lg:grid-cols-2 gap-16 items-center">
        {/* Left */}
        <div>
          <div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-[11px] tracking-[0.2em] uppercase font-semibold mb-8"
            style={{
              background: `${C.gold}18`,
              color: C.goldLight,
              border: `1px solid ${C.gold}35`,
            }}
          >
            <Sparkles size={10} />
            Cílios · Micropigmentação · Beleza Feminina
          </div>

          <h1
            className="font-bold leading-[1.08] mb-6"
            style={{ color: C.white, fontFamily: "'Georgia', serif", fontSize: "clamp(2.4rem, 5.5vw, 4rem)" }}
          >
            Realce sua{" "}
            <span
              style={{
                background: `linear-gradient(135deg, ${C.goldLight}, ${C.gold})`,
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              beleza
            </span>
            {" "}com cílios e micropigmentação
          </h1>

          <p
            className="text-[15px] leading-[1.75] mb-10 max-w-[480px]"
            style={{ color: `${C.nudeRose}99` }}
          >
            Atendimentos personalizados para mulheres que desejam se sentir mais
            confiantes, elegantes e prontas para qualquer ocasião.
          </p>

          <div className="flex flex-col sm:flex-row gap-3">
            <BtnGold href={BOOKING_URL}>
              <Calendar size={15} />
              Agendar online
            </BtnGold>
            <BtnGhost href={INSTAGRAM_URL} dark>
              <Instagram size={15} />
              Ver Instagram
            </BtnGhost>
          </div>

          {/* Trust strip */}
          <div className="flex flex-wrap items-center gap-5 mt-10 pt-8" style={{ borderTop: `1px solid ${C.white}12` }}>
            {[
              { v: "+500",   l: "Clientes" },
              { v: "100%",   l: "Satisfação" },
              { v: "+1.2k",  l: "Procedimentos" },
            ].map((s) => (
              <div key={s.l}>
                <p className="text-2xl font-bold" style={{ color: C.white, fontFamily: "'Georgia', serif" }}>
                  {s.v}
                </p>
                <p className="text-[11px] tracking-widest uppercase" style={{ color: `${C.nudeRose}77` }}>
                  {s.l}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Right: floating cards */}
        <div className="hidden lg:flex flex-col gap-4 items-end">
          {[
            {
              bg: `${C.white}0f`,
              border: `${C.nudeRose}30`,
              label: "Clientes atendidas",
              value: "+500",
              sub: "mulheres que confiaram",
              labelColor: C.rose,
              valueColor: C.white,
            },
            {
              bg: `${C.gold}14`,
              border: `${C.gold}35`,
              label: "Satisfação garantida",
              value: "100%",
              sub: null,
              stars: true,
              labelColor: C.goldLight,
              valueColor: C.white,
            },
            {
              bg: `${C.nudeRose}18`,
              border: `${C.rose}30`,
              label: "Procedimentos realizados",
              value: "+1.200",
              sub: "com cuidado e naturalidade",
              labelColor: `${C.nudeRose}bb`,
              valueColor: C.white,
            },
          ].map((card, i) => (
            <div
              key={i}
              className="rounded-2xl px-7 py-5 w-72 backdrop-blur-sm"
              style={{
                background: card.bg,
                border: `1px solid ${card.border}`,
                transform: i === 1 ? "translateX(-24px)" : "none",
              }}
            >
              <p className="text-[11px] uppercase tracking-widest mb-1 font-medium" style={{ color: card.labelColor }}>
                {card.label}
              </p>
              <p className="text-3xl font-bold mb-1" style={{ color: card.valueColor, fontFamily: "'Georgia', serif" }}>
                {card.value}
              </p>
              {card.stars ? (
                <div className="flex gap-1">
                  {[...Array(5)].map((_, j) => (
                    <Star key={j} size={12} fill={C.gold} stroke="none" />
                  ))}
                </div>
              ) : (
                <p className="text-[11px]" style={{ color: `${C.nudeRose}66` }}>{card.sub}</p>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1">
        <div
          className="w-5 h-8 rounded-full border flex items-start justify-center pt-1.5"
          style={{ borderColor: `${C.white}25` }}
        >
          <div
            className="w-1 h-1.5 rounded-full animate-bounce"
            style={{ background: `${C.gold}88` }}
          />
        </div>
      </div>
    </section>
  );
}

// ── 3. Categorias ─────────────────────────────────────────────────────────────
function Categories() {
  const cards = [
    {
      icon: <Eye size={26} />,
      title: "Extensão de Cílios",
      desc: "Olhar marcante, sofisticado e natural — do clássico ao volume intenso.",
      href: BOOKING_URL,
      cta: "Agendar agora",
    },
    {
      icon: <Brush size={26} />,
      title: "Micropigmentação",
      desc: "Sobrancelhas definidas e harmônicas que valorizam seu rosto todos os dias.",
      href: BOOKING_URL,
      cta: "Agendar agora",
    },
    {
      icon: <Instagram size={26} />,
      title: "Ver Resultados",
      desc: "Transformações reais. Acompanhe cada detalhe no nosso Instagram.",
      href: INSTAGRAM_URL,
      cta: "Abrir Instagram",
    },
  ];

  return (
    <section className="py-24 px-5 sm:px-8" style={{ background: C.white }}>
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-14">
          <Pill>O que você procura?</Pill>
          <h2 className="text-3xl sm:text-4xl font-bold" style={{ color: C.brown, fontFamily: "'Georgia', serif" }}>
            Escolha seu serviço
          </h2>
          <Divider />
        </div>

        <div className="grid sm:grid-cols-3 gap-5">
          {cards.map((c, i) => (
            <a
              key={c.title}
              href={c.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-3xl p-8 flex flex-col gap-5 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl border"
              style={{ borderColor: C.nudeRose, background: C.nude }}
            >
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-300 group-hover:scale-110"
                style={{ background: `linear-gradient(135deg, ${C.nudeRose}, ${C.rose}55)`, color: C.brownLight }}
              >
                {c.icon}
              </div>
              <div>
                <h3 className="text-[17px] font-bold mb-2" style={{ color: C.brown, fontFamily: "'Georgia', serif" }}>
                  {c.title}
                </h3>
                <p className="text-[13px] leading-relaxed" style={{ color: C.brownLight }}>
                  {c.desc}
                </p>
              </div>
              <div
                className="mt-auto inline-flex items-center gap-1.5 text-[13px] font-semibold transition-all duration-200 group-hover:gap-3"
                style={{ color: C.roseDeep }}
              >
                {c.cta}
                <ArrowRight size={13} />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── 4. Sobre ──────────────────────────────────────────────────────────────────
function About() {
  return (
    <section
      id="sobre"
      className="py-24 px-5 sm:px-8"
      style={{ background: `linear-gradient(160deg, ${C.nudeRose}55 0%, ${C.nude} 100%)` }}
    >
      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-14 items-center">
        {/* Decorative box */}
        <div className="relative">
          <div
            className="relative rounded-3xl overflow-hidden shadow-2xl"
            style={{
              aspectRatio: "4/5",
              backgroundImage: `
                linear-gradient(180deg, ${C.dark}10 0%, ${C.dark}18 42%, ${C.dark}cc 100%),
                url("/images/kemylly-portrait.png")
              `,
              backgroundSize: "cover",
              backgroundPosition: "center top",
              border: `1px solid ${C.nudeRose}`,
            }}
          >
            <div
              className="absolute inset-0 flex flex-col items-center gap-4 p-10 text-center"
              style={{ justifyContent: "flex-end" }}
            >
              <Sparkles size={36} style={{ color: C.gold }} />
              <p
                className="text-xl font-bold leading-snug"
                style={{ color: C.white, fontFamily: "'Georgia', serif", textShadow: "0 2px 18px rgba(0,0,0,0.45)" }}
              >
                "Beleza não é exagero. É harmonia, cuidado e confiança."
              </p>
              <div className="w-8 h-px" style={{ background: C.gold }} />
              <p className="text-xs tracking-widest uppercase" style={{ color: C.goldLight }}>
                Kemylly Beauty
              </p>
            </div>
          </div>
          {/* Accent dot */}
          <div
            className="absolute -bottom-4 -right-4 w-20 h-20 rounded-full"
            style={{ background: `${C.gold}22`, border: `1px solid ${C.gold}33` }}
          />
        </div>

        {/* Text */}
        <div>
          <Pill>Sobre nós</Pill>
          <h2 className="text-3xl sm:text-4xl font-bold mb-6" style={{ color: C.brown, fontFamily: "'Georgia', serif" }}>
            Quem é a<br />Kemylly Beauty?
          </h2>
          <div className="space-y-4 text-[15px] leading-[1.8]" style={{ color: C.brownLight }}>
            <p>
              A Kemylly Beauty nasceu com o propósito de realçar a beleza feminina de
              forma leve, cuidadosa e natural.
            </p>
            <p>
              Cada atendimento é pensado para valorizar a individualidade de cada cliente,
              respeitando o formato do rosto, o estilo pessoal e o resultado desejado.
            </p>
            <p>
              Mais do que estética, o trabalho da Kemylly Beauty é sobre autoestima,
              confiança e cuidado.
            </p>
          </div>
          <div className="mt-8">
            <BtnGold href={BOOKING_URL}>
              <Calendar size={14} />
              Agendar meu horário
            </BtnGold>
          </div>
        </div>
      </div>
    </section>
  );
}

// ── 5. Serviços ───────────────────────────────────────────────────────────────
function Services() {
  const cilios = [
    { name: "Extensão de Cílios",  desc: "Olhar sofisticado e natural" },
    { name: "Volume Brasileiro",    desc: "Volume leve e feminino" },
    { name: "Volume Egípcio",       desc: "Drama e elegância" },
    { name: "Volume Fio a Fio",     desc: "Ultra naturalidade" },
  ];
  const micro = [
    { name: "Design de Sobrancelhas",              desc: "Harmonia facial" },
    { name: "Micropigmentação de Sobrancelhas",    desc: "Beleza duradoura" },
    { name: "Retoque de Micropigmentação",         desc: "Resultado impecável" },
    { name: "Avaliação Personalizada",             desc: "Diagnóstico individual" },
  ];

  function ServiceColumn({ title, icon, items }: { title: string; icon: React.ReactNode; items: { name: string; desc: string }[] }) {
    return (
      <div className="flex-1">
        <div className="flex items-center gap-3 mb-6 pb-4" style={{ borderBottom: `1px solid ${C.nudeRose}` }}>
          <div
            className="w-9 h-9 rounded-xl flex items-center justify-center"
            style={{ background: `${C.rose}22`, color: C.roseDeep }}
          >
            {icon}
          </div>
          <h3 className="font-bold text-[15px]" style={{ color: C.brown, fontFamily: "'Georgia', serif" }}>
            {title}
          </h3>
        </div>
        <ul className="space-y-3">
          {items.map((item) => (
            <li
              key={item.name}
              className="flex items-center justify-between gap-4 py-3 px-4 rounded-xl transition-all duration-200 hover:shadow-md group"
              style={{ background: C.white, border: `1px solid ${C.nudeRose}88` }}
            >
              <div>
                <p className="text-[14px] font-semibold" style={{ color: C.brown }}>
                  {item.name}
                </p>
                <p className="text-[12px]" style={{ color: C.rose }}>
                  {item.desc}
                </p>
              </div>
              <CheckCircle size={15} style={{ color: C.gold, flexShrink: 0 }} />
            </li>
          ))}
        </ul>
      </div>
    );
  }

  return (
    <section id="servicos" className="py-24 px-5 sm:px-8" style={{ background: C.nude }}>
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-14">
          <Pill>Procedimentos</Pill>
          <h2 className="text-3xl sm:text-4xl font-bold" style={{ color: C.brown, fontFamily: "'Georgia', serif" }}>
            Nossos serviços
          </h2>
          <Divider />
        </div>

        <div className="flex flex-col md:flex-row gap-8">
          <ServiceColumn title="Cílios" icon={<Eye size={17} />} items={cilios} />
          <div className="hidden md:block w-px" style={{ background: C.nudeRose }} />
          <ServiceColumn title="Micropigmentação" icon={<Brush size={17} />} items={micro} />
        </div>

        <div className="text-center mt-12">
          <BtnGold href={BOOKING_URL}>
            <Calendar size={14} />
            Agendar meu procedimento
          </BtnGold>
        </div>
      </div>
    </section>
  );
}

// ── 6. Autoridade ─────────────────────────────────────────────────────────────
function Authority() {
  const items = [
    { icon: <UserCheck size={20} />, title: "Atendimento personalizado",   desc: "Cada cliente é única e tratada como tal" },
    { icon: <Leaf size={20} />,      title: "Resultado natural e elegante", desc: "Técnicas que valorizam sua beleza" },
    { icon: <Shield size={20} />,    title: "Técnica com segurança",        desc: "Protocolos rigorosos de biossegurança" },
    { icon: <Heart size={20} />,     title: "Cuidado com cada detalhe",     desc: "Atenção em cada etapa do procedimento" },
    { icon: <Gem size={20} />,       title: "Materiais selecionados",       desc: "Apenas produtos de alta qualidade" },
    { icon: <Star size={20} />,      title: "Experiência focada em você",   desc: "Ambiente acolhedor e confortável" },
  ];

  return (
    <section
      className="py-24 px-5 sm:px-8"
      style={{ background: `linear-gradient(160deg, ${C.dark} 0%, #231815 100%)` }}
    >
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-14">
          <span
            className="inline-block text-[10px] tracking-[0.22em] uppercase font-bold mb-4 px-4 py-1.5 rounded-full"
            style={{ background: `${C.gold}20`, color: C.goldLight }}
          >
            Por que nos escolher
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold" style={{ color: C.white, fontFamily: "'Georgia', serif" }}>
            Autoridade e cuidado
          </h2>
          <div className="flex items-center justify-center gap-3 my-5">
            <div className="h-px w-10" style={{ background: `linear-gradient(to right, transparent, ${C.gold})` }} />
            <Sparkles size={12} style={{ color: C.gold }} />
            <div className="h-px w-10" style={{ background: `linear-gradient(to left, transparent, ${C.gold})` }} />
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {items.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl p-6 flex gap-4 items-start transition-all duration-300 hover:scale-[1.02]"
              style={{ background: `${C.white}07`, border: `1px solid ${C.gold}20` }}
            >
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                style={{ background: `${C.gold}20`, color: C.gold }}
              >
                {item.icon}
              </div>
              <div>
                <h3 className="font-semibold text-[14px] mb-1" style={{ color: C.white }}>
                  {item.title}
                </h3>
                <p className="text-[12px] leading-relaxed" style={{ color: `${C.nudeRose}77` }}>
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── 7. Galeria / Resultados ───────────────────────────────────────────────────
function Results() {
  const items = [
    {
      label: "Olhar mais marcante",
      tag: "Cílios",
      accent: C.rose,
      src: "/images/results/resultado-cilios-01.png",
      alt: "Cliente com extensão de cílios e sobrancelhas preenchidas",
      position: "center top",
    },
    {
      label: "Sobrancelhas definidas",
      tag: "Micropigmentação",
      accent: C.gold,
      src: "/images/results/resultado-micropigmentacao-01.png",
      alt: "Resultado de micropigmentação de sobrancelhas com cílios destacados",
      position: "center center",
    },
    {
      label: "Resultado natural",
      tag: "Fio a Fio",
      accent: C.roseDeep,
      src: "/images/results/resultado-cilios-02.png",
      alt: "Cliente com extensão de cílios em resultado natural",
      position: "center center",
    },
    {
      label: "Beleza para o dia a dia",
      tag: "Volume Brasileiro",
      accent: C.brownLight,
      src: "/images/results/resultado-cilios-03.png",
      alt: "Close de extensão de cílios com volume brasileiro",
      position: "center center",
    },
    {
      label: "Acabamento delicado",
      tag: "Cílios",
      accent: C.rose,
      src: "/images/results/resultado-cilios-04.png",
      alt: "Cliente com extensão de cílios delicada",
      position: "center center",
    },
    {
      label: "Harmonia facial",
      tag: "Sobrancelhas",
      accent: C.gold,
      src: "/images/results/resultado-sobrancelhas-01.png",
      alt: "Resultado de sobrancelhas em procedimento estético",
      position: "center center",
    },
  ];

  return (
    <section id="resultados" className="py-24 px-5 sm:px-8" style={{ background: C.white }}>
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-14">
          <Pill>Transformações</Pill>
          <h2 className="text-3xl sm:text-4xl font-bold" style={{ color: C.brown, fontFamily: "'Georgia', serif" }}>
            Resultados que falam
          </h2>
          <Divider />
        </div>

        {/* Mosaic grid */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
          {items.map((item, i) => (
            <div
              key={item.label}
              className="relative rounded-2xl overflow-hidden group cursor-pointer transition-all duration-400 hover:-translate-y-1 hover:shadow-2xl"
              style={{
                aspectRatio: i === 0 || i === 3 ? "4/5" : "3/4",
                background: C.nude,
                border: `1px solid ${C.nudeRose}`,
              }}
            >
              <img
                src={item.src}
                alt={item.alt}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                style={{ objectPosition: item.position }}
              />

              <div
                className="absolute inset-0 transition-opacity duration-300 group-hover:opacity-70"
                style={{ background: `linear-gradient(to top, ${C.brown}88 0%, ${C.dark}10 52%, transparent 100%)` }}
              />

              {/* Hover overlay */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center"
                style={{ background: `${C.brown}88`, backdropFilter: "blur(4px)" }}
              >
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-5 py-2.5 rounded-full text-[13px] font-semibold"
                  style={{ background: C.white, color: C.brown }}
                >
                  <Instagram size={13} />
                  Ver no Instagram
                </a>
              </div>

              {/* Label */}
              <div
                className="absolute bottom-0 left-0 right-0 px-4 py-4"
                style={{
                  background: `linear-gradient(to top, ${C.brown}cc, transparent)`,
                }}
              >
                <span
                  className="inline-block text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full mb-1 font-semibold"
                  style={{ background: `${item.accent}30`, color: item.accent }}
                >
                  {item.tag}
                </span>
                <p className="text-[13px] font-semibold" style={{ color: C.white }}>
                  {item.label}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <BtnGhost href={INSTAGRAM_URL}>
            <Instagram size={14} />
            Ver mais resultados no Instagram
          </BtnGhost>
        </div>
      </div>
    </section>
  );
}

// ── 8. Depoimentos ────────────────────────────────────────────────────────────
function Testimonials() {
  const items = [
    { text: "Amei o resultado, ficou natural e muito delicado.",          name: "Ana Carolina", role: "Extensão de Cílios"   },
    { text: "Meu olhar mudou completamente, me senti muito mais confiante.", name: "Júlia Martins", role: "Volume Brasileiro"   },
    { text: "Atendimento cuidadoso e resultado impecável.",                name: "Fernanda Lima", role: "Micropigmentação"    },
    { text: "Minhas sobrancelhas ficaram lindas e harmônicas.",            name: "Beatriz Souza", role: "Design de Sobrancelhas" },
  ];

  return (
    <section
      className="py-24 px-5 sm:px-8"
      style={{ background: `linear-gradient(160deg, ${C.nudeRose}50, ${C.nude})` }}
    >
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-14">
          <Pill>Depoimentos</Pill>
          <h2 className="text-3xl sm:text-4xl font-bold" style={{ color: C.brown, fontFamily: "'Georgia', serif" }}>
            O que dizem nossas clientes
          </h2>
          <Divider />
        </div>

        <div className="grid sm:grid-cols-2 gap-5">
          {items.map((t) => (
            <div
              key={t.name}
              className="rounded-2xl p-7 border transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
              style={{ background: C.white, borderColor: C.nudeRose }}
            >
              <div className="flex gap-0.5 mb-5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={14} fill={C.gold} stroke="none" />
                ))}
              </div>
              <p
                className="text-[15px] leading-[1.75] mb-6 italic"
                style={{ color: C.brownLight, fontFamily: "'Georgia', serif" }}
              >
                "{t.text}"
              </p>
              <div
                className="flex items-center gap-3 pt-4"
                style={{ borderTop: `1px solid ${C.nudeRose}` }}
              >
                <div
                  className="w-9 h-9 rounded-full flex items-center justify-center text-[13px] font-bold shrink-0"
                  style={{ background: `linear-gradient(135deg, ${C.nudeRose}, ${C.rose}55)`, color: C.brown }}
                >
                  {t.name[0]}
                </div>
                <div>
                  <p className="text-[13px] font-semibold" style={{ color: C.brown }}>
                    {t.name}
                  </p>
                  <p className="text-[11px]" style={{ color: C.rose }}>
                    {t.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── 9. Como funciona ──────────────────────────────────────────────────────────
function HowItWorks() {
  const steps = [
    { n: "01", title: "Acesse o site de agendamento",    desc: "Clique em Agendar online a qualquer momento." },
    { n: "02", title: "Escolha o procedimento",          desc: "Extensão de cílios, micropigmentação e mais." },
    { n: "03", title: "Verifique os horários",           desc: "Escolha o dia e hora que melhor se encaixam." },
    { n: "04", title: "Confirme seu agendamento",        desc: "Finalize online, sem filas nem espera." },
    { n: "05", title: "Comparece e se transforma",       desc: "Apareça, relaxe e saia renovada." },
  ];

  return (
    <section className="py-24 px-5 sm:px-8" style={{ background: C.nude }}>
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-14">
          <Pill>Agendamento simples</Pill>
          <h2 className="text-3xl sm:text-4xl font-bold" style={{ color: C.brown, fontFamily: "'Georgia', serif" }}>
            Como funciona?
          </h2>
          <Divider />
        </div>

        <div className="space-y-4">
          {steps.map((s, i) => (
            <div
              key={s.n}
              className="flex gap-5 items-start p-5 rounded-2xl transition-all duration-200 hover:shadow-md border"
              style={{ background: C.white, borderColor: C.nudeRose }}
            >
              <div
                className="w-11 h-11 rounded-full flex items-center justify-center text-[13px] font-bold shrink-0"
                style={{
                  background: i === 0
                    ? `linear-gradient(135deg, ${C.gold}, ${C.roseDeep})`
                    : `${C.nudeRose}`,
                  color: i === 0 ? C.white : C.brownLight,
                }}
              >
                {s.n}
              </div>
              <div className="pt-0.5">
                <p className="text-[14px] font-semibold mb-0.5" style={{ color: C.brown }}>
                  {s.title}
                </p>
                <p className="text-[13px]" style={{ color: C.brownLight }}>
                  {s.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <BtnGold href={BOOKING_URL}>
            <Calendar size={14} />
            Agendar agora
          </BtnGold>
        </div>
      </div>
    </section>
  );
}

// ── 10. FAQ ───────────────────────────────────────────────────────────────────
function FAQ() {
  const [open, setOpen] = useState<number | null>(null);
  const items = [
    {
      q: "Como faço para agendar?",
      a: "É simples! Clique em Agendar online, escolha o procedimento e o horário disponível. Tudo é feito diretamente pelo site de agendamento, sem precisar ligar ou esperar.",
    },
    {
      q: "A extensão de cílios fica natural?",
      a: "Sim! A extensão é completamente personalizada conforme seus cílios naturais, formato de olho e estilo pessoal. O resultado pode ser discreto ou mais marcante, conforme sua preferência.",
    },
    {
      q: "A micropigmentação fica muito escura?",
      a: "Não. A técnica respeita sua beleza natural, garantindo um resultado harmônico e adequado ao seu tom de pele. A intensidade é alinhada durante a avaliação personalizada.",
    },
    {
      q: "Preciso fazer manutenção?",
      a: "A extensão de cílios requer manutenção a cada 3 a 4 semanas. A micropigmentação dura de 1 a 2 anos e pode precisar de um retoque para manter o resultado perfeito.",
    },
    {
      q: "Onde vejo mais resultados?",
      a: "Acesse o Instagram @kemylly_beauty para ver fotos reais de clientes e acompanhar todas as novidades e transformações.",
    },
  ];

  return (
    <section id="faq" className="py-24 px-5 sm:px-8" style={{ background: C.white }}>
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-14">
          <Pill>Dúvidas frequentes</Pill>
          <h2 className="text-3xl sm:text-4xl font-bold" style={{ color: C.brown, fontFamily: "'Georgia', serif" }}>
            Perguntas frequentes
          </h2>
          <Divider />
        </div>

        <div className="space-y-2">
          {items.map((item, i) => (
            <div
              key={i}
              className="rounded-2xl border overflow-hidden transition-all duration-200"
              style={{
                borderColor: open === i ? C.rose : `${C.nudeRose}`,
                background: open === i ? C.nude : C.white,
              }}
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between px-6 py-5 text-left gap-4"
              >
                <span className="text-[14px] font-semibold" style={{ color: C.brown }}>
                  {item.q}
                </span>
                <div
                  className="w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-all duration-200"
                  style={{
                    background: open === i ? `${C.rose}22` : `${C.nudeRose}55`,
                  }}
                >
                  {open === i
                    ? <ChevronUp size={14} style={{ color: C.roseDeep }} />
                    : <ChevronDown size={14} style={{ color: C.brownLight }} />
                  }
                </div>
              </button>
              {open === i && (
                <div className="px-6 pb-5 text-[14px] leading-[1.75]" style={{ color: C.brownLight }}>
                  {item.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── 11. CTA Final ─────────────────────────────────────────────────────────────
function CTAFinal() {
  return (
    <section
      id="contato"
      className="relative overflow-hidden py-28 px-5 sm:px-8"
      style={{ background: C.dark }}
    >
      {/* Glow blobs */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] rounded-full blur-3xl opacity-20 pointer-events-none"
        style={{ background: C.rose }}
      />
      <div
        className="absolute bottom-0 right-0 w-72 h-72 rounded-full blur-3xl opacity-15 pointer-events-none"
        style={{ background: C.gold }}
      />

      <div className="relative z-10 max-w-2xl mx-auto text-center">
        <div
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-[11px] tracking-widest uppercase font-semibold mb-8"
          style={{ background: `${C.gold}18`, color: C.goldLight, border: `1px solid ${C.gold}30` }}
        >
          <Sparkles size={10} />
          Pronta para se transformar?
        </div>

        <h2
          className="font-bold leading-[1.1] mb-6"
          style={{ color: C.white, fontFamily: "'Georgia', serif", fontSize: "clamp(2rem, 5vw, 3.2rem)" }}
        >
          Pronta para realçar<br />
          <span
            style={{
              background: `linear-gradient(135deg, ${C.goldLight}, ${C.rose})`,
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            sua beleza?
          </span>
        </h2>

        <p className="text-[15px] leading-[1.75] mb-10 max-w-md mx-auto" style={{ color: `${C.nudeRose}99` }}>
          Agende seu atendimento online e descubra como pequenos detalhes podem
          transformar sua autoestima e sua confiança.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <BtnGold href={BOOKING_URL}>
            <Calendar size={15} />
            Agendar online
          </BtnGold>
          <BtnGhost href={INSTAGRAM_URL} dark>
            <Instagram size={15} />
            Acompanhar no Instagram
          </BtnGhost>
        </div>

        {/* Quick info */}
        <div className="flex flex-wrap justify-center gap-6 mt-12 pt-8" style={{ borderTop: `1px solid ${C.white}12` }}>
          <div className="flex items-center gap-2 text-[12px]" style={{ color: `${C.nudeRose}77` }}>
            <MapPin size={13} style={{ color: C.gold }} />
            Atendimento personalizado
          </div>
          <div className="flex items-center gap-2 text-[12px]" style={{ color: `${C.nudeRose}77` }}>
            <Clock size={13} style={{ color: C.gold }} />
            Horários disponíveis online
          </div>
          <div className="flex items-center gap-2 text-[12px]" style={{ color: `${C.nudeRose}77` }}>
            <CheckCircle size={13} style={{ color: C.gold }} />
            Resultado garantido
          </div>
        </div>
      </div>
    </section>
  );
}

// ── 12. Footer ────────────────────────────────────────────────────────────────
function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer
      className="py-14 px-5 sm:px-8"
      style={{ background: C.brown, borderTop: `1px solid ${C.gold}18` }}
    >
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between gap-10 mb-10">
          <div className="max-w-xs">
            <div className="flex items-center gap-2 mb-3">
              <Sparkles size={14} style={{ color: C.gold }} />
              <span className="text-[17px] font-bold" style={{ color: C.white, fontFamily: "'Georgia', serif" }}>
                Kemylly Beauty
              </span>
            </div>
            <p className="text-[12px] mb-2" style={{ color: `${C.nudeRose}66` }}>
              Cílios · Micropigmentação · Beleza feminina
            </p>
            <p className="text-[12px] italic" style={{ color: `${C.gold}77`, fontFamily: "'Georgia', serif" }}>
              Beleza com cuidado, naturalidade e confiança.
            </p>
          </div>

          <div className="flex gap-12">
            <div>
              <p className="text-[10px] uppercase tracking-widest mb-4 font-bold" style={{ color: `${C.gold}88` }}>
                Links
              </p>
              <div className="flex flex-col gap-3">
                {[
                  { label: "Instagram",   href: INSTAGRAM_URL },
                  { label: "Agendamento", href: BOOKING_URL   },
                  { label: "Serviços",    href: "#servicos"   },
                  { label: "Resultados",  href: "#resultados" },
                ].map((l) => (
                  <a
                    key={l.label}
                    href={l.href}
                    target={l.href.startsWith("http") ? "_blank" : undefined}
                    rel={l.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="text-[13px] transition-opacity hover:opacity-50"
                    style={{ color: `${C.nudeRose}88` }}
                  >
                    {l.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div
          className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-[12px]"
          style={{ borderTop: `1px solid ${C.gold}18`, color: `${C.nudeRose}44` }}
        >
          <p>© {year} Kemylly Beauty. Todos os direitos reservados.</p>
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 transition-opacity hover:opacity-60"
            style={{ color: `${C.nudeRose}66` }}
          >
            <Instagram size={12} />
            @kemylly_beauty
          </a>
        </div>
      </div>
    </footer>
  );
}

// ── Floating CTA ──────────────────────────────────────────────────────────────
function FloatingCTA() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const fn = () => setVisible(window.scrollY > 300);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <a
      href={BOOKING_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-5 sm:right-8 z-50 flex items-center gap-2.5 px-5 py-3.5 rounded-full font-semibold text-[13px] transition-all duration-500"
      style={{
        background: `linear-gradient(135deg, ${C.gold}, ${C.roseDeep})`,
        color: C.white,
        boxShadow: `0 8px 32px ${C.gold}55`,
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0) scale(1)" : "translateY(20px) scale(0.9)",
        pointerEvents: visible ? "auto" : "none",
        letterSpacing: "0.04em",
      }}
    >
      <Calendar size={14} />
      Agendar
    </a>
  );
}

// ── Page ──────────────────────────────────────────────────────────────────────
export default function Page() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Categories />
        <About />
        <Services />
        <Authority />
        <Results />
        <Testimonials />
        <HowItWorks />
        <FAQ />
        <CTAFinal />
      </main>
      <Footer />
      <FloatingCTA />
    </>
  );
}
