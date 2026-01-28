"use client";

import { cv } from "@/data/cv";
import React from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";

function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0 },
};

function Reveal({
  children,
  delay = 0,
}: {
  children: React.ReactNode;
  delay?: number;
}) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.25 }}
      transition={{
        duration: reduced ? 0 : 0.65,
        ease: [0.22, 1, 0.36, 1],
        delay,
      }}
    >
      {children}
    </motion.div>
  );
}

function SectionTitle({ eyebrow, title }: { eyebrow?: string; title: string }) {
  return (
    <div className="space-y-2">
      {eyebrow && (
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-white/45">
          {eyebrow}
        </p>
      )}
      <h2 className="text-xl font-semibold tracking-tight text-white">
        {title}
      </h2>
    </div>
  );
}

function Button({
  href,
  children,
  variant = "ghost",
}: {
  href: string;
  children: React.ReactNode;
  variant?: "ghost" | "primary";
}) {
  const base =
    "inline-flex items-center justify-center rounded-xl px-4 py-2 text-sm font-semibold transition will-change-transform";
  const primary = "bg-white text-black hover:opacity-90 active:scale-[0.98]";
  const ghost =
    "border border-white/10 bg-white/5 text-white/85 hover:bg-white/10 active:scale-[0.98]";

  return (
    <a className={cn(base, variant === "primary" ? primary : ghost)} href={href}>
      {children}
    </a>
  );
}

function GlassCard({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "group relative overflow-hidden rounded-2xl border border-white/10 bg-white/4 p-6 backdrop-blur",
        "transition hover:bg-white/6 hover:border-white/15",
        className
      )}
    >
      <div className="pointer-events-none absolute inset-0 opacity-0 transition duration-500 group-hover:opacity-100">
        <div className="absolute -left-28 -top-28 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
        <div className="absolute -right-28 -bottom-28 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
      </div>
      <div className="relative">{children}</div>
    </div>
  );
}

function NavLink({
  href,
  children,
  onClick,
}: {
  href: string;
  children: React.ReactNode;
  onClick?: () => void;
}) {
  return (
    <a
      href={href}
      onClick={onClick}
      className="group relative text-sm text-white/70 transition hover:text-white"
    >
      <span className="relative">
        {children}
        <span className="absolute -bottom-1 left-0 h-px w-0 bg-white/60 transition-all duration-300 group-hover:w-full" />
      </span>
    </a>
  );
}

function SkillPill({ label }: { label: string }) {
  return (
    <motion.span
      whileHover={{ y: -2, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: "spring", stiffness: 500, damping: 30 }}
      className="group relative inline-flex items-center overflow-hidden rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/80 hover:border-white/20 hover:bg-white/8"
    >
      <span className="pointer-events-none absolute -left-10 top-0 h-full w-10 rotate-12 bg-white/10 opacity-0 blur-md transition duration-500 group-hover:translate-x-35 group-hover:opacity-100" />

      <span className="relative">{label}</span>
    </motion.span>
  );
}

function SkillsGrid({ skills }: { skills: Record<string, string[]> }) {
  const entries = Object.entries(skills);

  return (
    <div className="mt-6 grid gap-4 md:grid-cols-2">
      {entries.map(([group, items], idx) => (
        <Reveal key={group} delay={0.04 * idx}>
          <GlassCard className="p-5">
            <div className="flex items-center justify-between gap-3">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/50">
                {group}
              </p>
              <span className="text-xs text-white/40">{items.length}</span>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {items.map((s) => (
                <SkillPill key={s} label={s} />
              ))}
            </div>
          </GlassCard>
        </Reveal>
      ))}
    </div>
  );
}

function MobileMenuButton({
  open,
  onClick,
}: {
  open: boolean;
  onClick: () => void;
}) {
  return (
    <button
      aria-label={open ? "Close menu" : "Open menu"}
      aria-expanded={open}
      onClick={onClick}
      className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white/85 transition hover:bg-white/10 active:scale-[0.98] md:hidden"
    >
      <div className="relative h-4 w-5">
        <span
          className={cn(
            "absolute left-0 top-0 h-px w-5 bg-white/80 transition",
            open && "top-2 rotate-45"
          )}
        />
        <span
          className={cn(
            "absolute left-0 top-2 h-px w-5 bg-white/80 transition",
            open && "opacity-0"
          )}
        />
        <span
          className={cn(
            "absolute left-0 top-4 h-px w-5 bg-white/80 transition",
            open && "top-2 -rotate-45"
          )}
        />
      </div>
    </button>
  );
}

/**
 * Particles: rendered only after mount to avoid SSR hydration mismatch.
 * IMPORTANT: keep hooks order stable (useMemo always called).
 */
function ParticleLayer() {
  const [mounted, setMounted] = React.useState(false);
  React.useEffect(() => setMounted(true), []);

  const particles = React.useMemo(() => {
    const count = 70;

    const roundStr = (n: number, d: number) => n.toFixed(d);

    // deterministic pseudo-random so it's stable
    const rand = (i: number, n: number) => {
      const x = Math.sin((i + 1) * 999 + n * 97) * 10000;
      return x - Math.floor(x);
    };

    return Array.from({ length: count }).map((_, i) => {
      const left = `${roundStr(rand(i, 1) * 100, 4)}%`;
      const size = `${roundStr(1 + rand(i, 2) * 2, 4)}px`;
      const duration = `${roundStr(18 + rand(i, 3) * 24, 4)}s`;
      const delay = `${roundStr(-(rand(i, 4) * 42), 4)}s`;
      const opacity = roundStr(0.04 + rand(i, 5) * 0.1, 6);
      const blur = `blur(${roundStr(0.15 + rand(i, 6) * 0.45, 4)}px)`;

      return { left, size, duration, delay, opacity, blur };
    });
  }, []);

  if (!mounted) return null;

  return (
    <div className="particles" aria-hidden="true">
      {particles.map((p, idx) => (
        <span
          key={idx}
          className="particle"
          style={{
            left: p.left,
            width: p.size,
            height: p.size,
            animationDuration: p.duration,
            animationDelay: p.delay,
            opacity: p.opacity,
            filter: p.blur,
          }}
        />
      ))}
    </div>
  );
}

export default function Home() {
  const reduced = useReducedMotion();
  const [lang, setLang] = React.useState<"pt" | "en">("en");
  const data = cv[lang];

  const [menuOpen, setMenuOpen] = React.useState(false);

  // close menu on resize to md+
  React.useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768) setMenuOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const closeMenu = React.useCallback(() => setMenuOpen(false), []);

  const t = {
    pt: {
      about: "Sobre",
      experience: "Experiência",
      education: "Educação",
      skills: "Competências",
      contact: "Contacto",
      profileEyebrow: "Perfil",
      careerEyebrow: "Carreira",
      academicsEyebrow: "Academia",
      toolboxEyebrow: "Ferramentas",
      talkEyebrow: "Vamos falar",
      contactMe: "Contactar",
      viewExperience: "Ver experiência",
      sendIntro: "Envia-me uma mensagem e respondo assim que possível.",
      nameLabel: "Nome",
      emailLabel: "Email",
      messageLabel: "Mensagem",
      sendMessage: "Enviar mensagem",
      yourName: "O teu nome",
      yourEmail: "o-teu@email.com",
      yourMessage: "Escreve a tua mensagem...",
    },
    en: {
      about: "About",
      experience: "Experience",
      education: "Education",
      skills: "Skills",
      contact: "Contact",
      profileEyebrow: "Profile",
      careerEyebrow: "Career",
      academicsEyebrow: "Academics",
      toolboxEyebrow: "Toolbox",
      talkEyebrow: "Let’s talk",
      contactMe: "Contact me",
      viewExperience: "View experience",
      sendIntro:
        "Send me a message and I’ll get back to you as soon as possible.",
      nameLabel: "Name",
      emailLabel: "Email",
      messageLabel: "Message",
      sendMessage: "Send message",
      yourName: "Your name",
      yourEmail: "you@example.com",
      yourMessage: "Write your message...",
    },
  }[lang];

  return (
    <main className="min-h-screen bg-[#07080b] text-white">
      {/* background */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="wave-overlay" />
        <div className="wave-overlay wave-overlay--slow" />

        {/* particles (background only) */}
        <ParticleLayer />

        <motion.div
          aria-hidden="true"
          className="absolute -left-1/4 -top-1/4 h-160 w-160 rounded-full bg-white/6 blur-3xl"
          animate={reduced ? undefined : { x: [0, 40, 0], y: [0, 20, 0] }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          aria-hidden="true"
          className="absolute -right-1/4 top-10 h-180 w-180 rounded-full bg-white/6 blur-3xl"
          animate={reduced ? undefined : { x: [0, -35, 0], y: [0, 25, 0] }}
          transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          aria-hidden="true"
          className="absolute -bottom-1/3 left-1/2 h-200 w-200 -translate-x-1/2 rounded-full bg-white/5 blur-3xl"
          animate={reduced ? undefined : { y: [0, -20, 0] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        />

        <div className="absolute inset-0 bg-linear-to-b from-black/0 via-black/0 to-black/40" />
      </div>

      {/* navbar */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#07080b]/65 backdrop-blur">
        <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          {/* Name with glow */}
          <a href="#top" className="group relative">
            <span className="relative text-lg font-semibold tracking-tight text-white">
              RAFAEL MOREIRA
            </span>
            <span className="pointer-events-none absolute -inset-3 -z-10 rounded-2xl bg-white/10 opacity-70 blur-2xl transition duration-500 group-hover:opacity-100" />
            <span className="absolute -bottom-1 left-0 h-px w-0 bg-white/60 transition-all duration-300 group-hover:w-full" />
          </a>

          {/* Desktop links */}
          <div className="hidden items-center gap-6 md:flex">
            <NavLink href="#about">{t.about}</NavLink>
            <NavLink href="#experience">{t.experience}</NavLink>
            <NavLink href="#education">{t.education}</NavLink>
            <NavLink href="#skills">{t.skills}</NavLink>
            <NavLink href="#contact">{t.contact}</NavLink>
          </div>

          {/* Right */}
          <div className="flex items-center gap-2">
            {/* Language toggle */}
            <div className="hidden items-center rounded-xl border border-white/10 bg-white/5 p-1 md:flex">
              <button
                onClick={() => setLang("pt")}
                className={cn(
                  "rounded-lg px-2 py-1 text-xs font-semibold transition",
                  lang === "pt"
                    ? "bg-white text-black"
                    : "text-white/70 hover:text-white"
                )}
              >
                PT
              </button>
              <button
                onClick={() => setLang("en")}
                className={cn(
                  "rounded-lg px-2 py-1 text-xs font-semibold transition",
                  lang === "en"
                    ? "bg-white text-black"
                    : "text-white/70 hover:text-white"
                )}
              >
                EN
              </button>
            </div>

            {/* Desktop socials */}
            <a
              href={data.links.github}
              target="_blank"
              rel="noreferrer"
              className="hidden rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs text-white/80 transition hover:bg-white/10 active:scale-[0.98] md:inline-flex"
            >
              GitHub
            </a>
            <a
              href={data.links.linkedin}
              target="_blank"
              rel="noreferrer"
              className="hidden rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs text-white/80 transition hover:bg-white/10 active:scale-[0.98] md:inline-flex"
            >
              LinkedIn
            </a>

            {/* Mobile menu button */}
            <MobileMenuButton
              open={menuOpen}
              onClick={() => setMenuOpen((v) => !v)}
            />
          </div>
        </nav>

        {/* Mobile menu panel */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18 }}
              className="md:hidden"
            >
              <div className="mx-auto max-w-5xl px-6 pb-4">
                <div className="rounded-2xl border border-white/10 bg-white/4 p-3 backdrop-blur">
                  <div className="grid gap-2">
                    <NavLink href="#about" onClick={closeMenu}>
                      {t.about}
                    </NavLink>
                    <NavLink href="#experience" onClick={closeMenu}>
                      {t.experience}
                    </NavLink>
                    <NavLink href="#education" onClick={closeMenu}>
                      {t.education}
                    </NavLink>
                    <NavLink href="#skills" onClick={closeMenu}>
                      {t.skills}
                    </NavLink>
                    <NavLink href="#contact" onClick={closeMenu}>
                      {t.contact}
                    </NavLink>
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-2">
                    <div className="flex items-center rounded-xl border border-white/10 bg-white/5 p-1">
                      <button
                        onClick={() => setLang("pt")}
                        className={cn(
                          "rounded-lg px-2 py-1 text-xs font-semibold transition",
                          lang === "pt"
                            ? "bg-white text-black"
                            : "text-white/70 hover:text-white"
                        )}
                      >
                        PT
                      </button>
                      <button
                        onClick={() => setLang("en")}
                        className={cn(
                          "rounded-lg px-2 py-1 text-xs font-semibold transition",
                          lang === "en"
                            ? "bg-white text-black"
                            : "text-white/70 hover:text-white"
                        )}
                      >
                        EN
                      </button>
                    </div>

                    <div className="flex gap-2">
                      <a
                        href={data.links.github}
                        target="_blank"
                        rel="noreferrer"
                        className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs text-white/80 transition hover:bg-white/10 active:scale-[0.98]"
                      >
                        GitHub
                      </a>
                      <a
                        href={data.links.linkedin}
                        target="_blank"
                        rel="noreferrer"
                        className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs text-white/80 transition hover:bg-white/10 active:scale-[0.98]"
                      >
                        LinkedIn
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <div id="top" className="relative z-20 mx-auto max-w-5xl px-6 py-14">
        {/* Hero */}
        <section>
          <Reveal>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/70">
              <span className="h-1.5 w-1.5 rounded-full bg-white/60" />
              {data.location}
            </div>
          </Reveal>

          <Reveal delay={0.05}>
            <h1 className="mt-5 text-4xl font-semibold tracking-tight md:text-5xl">
              {data.name}
            </h1>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="mt-3 max-w-2xl text-base leading-7 text-white/70">
              {data.title}
            </p>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button href="#contact" variant="primary">
                {t.contactMe}
              </Button>
              <Button href="#experience" variant="ghost">
                {t.viewExperience}
              </Button>
            </div>
          </Reveal>
        </section>

        {/* About */}
        <section id="about" className="mt-16 scroll-mt-24">
          <Reveal>
            <SectionTitle eyebrow={t.profileEyebrow} title={t.about} />
          </Reveal>
          <Reveal delay={0.05}>
            <GlassCard className="mt-6">
              <p className="leading-7 text-white/75">{data.about}</p>
            </GlassCard>
          </Reveal>
        </section>

        {/* Experience */}
        <section id="experience" className="mt-16 scroll-mt-24">
          <Reveal>
            <SectionTitle eyebrow={t.careerEyebrow} title={t.experience} />
          </Reveal>

          <div className="mt-6 space-y-4">
            {data.experience.map((job, idx) => (
              <Reveal key={`${job.company}-${job.role}`} delay={0.03 * idx}>
                <GlassCard>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div>
                      <p className="text-base font-semibold">{job.role}</p>
                      <p className="mt-1 text-sm text-white/60">
                        {job.company}
                      </p>
                    </div>
                    <p className="text-xs text-white/45">{job.period}</p>
                  </div>

                  <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-white/75">
                    {job.bullets.map((b, i) => (
                      <li key={i}>{b}</li>
                    ))}
                  </ul>
                </GlassCard>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Education */}
        <section id="education" className="mt-16 scroll-mt-24">
          <Reveal>
            <SectionTitle eyebrow={t.academicsEyebrow} title={t.education} />
          </Reveal>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {data.education.map((ed, idx) => (
              <Reveal key={`${ed.school}-${ed.course}`} delay={0.03 * idx}>
                <GlassCard>
                  <p className="text-base font-semibold">{ed.course}</p>
                  <p className="mt-1 text-sm text-white/60">{ed.school}</p>
                </GlassCard>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Skills */}
        <section id="skills" className="mt-16 scroll-mt-24">
          <Reveal>
            <SectionTitle eyebrow={t.toolboxEyebrow} title={t.skills} />
          </Reveal>
          <SkillsGrid skills={data.skills} />
        </section>

        {/* Contact */}
        <section id="contact" className="mt-16 scroll-mt-24">
          <Reveal>
            <SectionTitle eyebrow={t.talkEyebrow} title={t.contact} />
          </Reveal>

          <Reveal delay={0.05}>
            <GlassCard className="mt-6">
              <p className="text-sm text-white/70">{t.sendIntro}</p>

              <form
                className="mt-6 space-y-4"
                action="https://formspree.io/f/mwpwlzle"
                method="POST"
              >
                <div>
                  <label className="mb-1 block text-xs text-white/60">
                    {t.nameLabel}
                  </label>
                  <input
                    name="name"
                    required
                    autoComplete="name"
                    className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/30 outline-none transition focus:border-white/25 focus:bg-white/7"
                    placeholder={t.yourName}
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs text-white/60">
                    {t.emailLabel}
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    autoComplete="email"
                    className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/30 outline-none transition focus:border-white/25 focus:bg-white/7"
                    placeholder={t.yourEmail}
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs text-white/60">
                    {t.messageLabel}
                  </label>
                  <textarea
                    name="message"
                    required
                    rows={6}
                    className="w-full resize-none rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/30 outline-none transition focus:border-white/25 focus:bg-white/7"
                    placeholder={t.yourMessage}
                  />
                </div>

                <input
                  type="hidden"
                  name="_subject"
                  value="New message from CV website"
                />

                <button
                  type="submit"
                  className="w-full rounded-xl bg-white px-4 py-3 text-sm font-semibold text-black transition hover:opacity-90 active:scale-[0.98]"
                >
                  {t.sendMessage}
                </button>
              </form>
            </GlassCard>
          </Reveal>
        </section>

        <footer className="mt-16 border-t border-white/10 py-10 text-xs text-white/45">
          © {new Date().getFullYear()} {data.name}
        </footer>
      </div>
    </main>
  );
}
