"use client";

import { motion } from "framer-motion";
import { Github, Linkedin, Mail } from "lucide-react";
import { useEffect, useState } from "react";

export default function Portfolio() {
  return (
    <main
      className="relative min-h-screen overflow-hidden bg-[#0b0f14] text-neutral-100 font-mono"
      style={{
        fontFamily:
          "'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",
      }}
    >
      {/* BACKGROUND */}
      <FloatingDotsBackground />

      {/* TOP BAR */}
      <header className="fixed top-0 left-0 z-20 w-full flex items-center justify-between px-6 py-4 text-sm tracking-widest">
        <span className="text-neutral-300">MARIANA BORGES</span>
        <span className="text-neutral-300">☰</span>
      </header>

      {/* HERO */}
      <section className="relative z-10 min-h-screen flex flex-col justify-center items-center text-center px-6">
        <TypingHello />

        <div className="relative mt-4">
          <FrameSVG />
          <div className="absolute inset-0 flex items-center justify-center">
            <TypingName />
          </div>
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3.2 }}
          className="mt-6 max-w-xl text-neutral-400 leading-relaxed text-sm md:text-base"
        >
          Desenvolvedora
          <br />
          transformando ideias em experiências digitais — do conceito ao código
        </motion.p>

        <div className="mt-12 flex gap-4">
          <a
            href="#projects"
            className="rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold hover:bg-blue-500 transition"
          >
            Ver projetos
          </a>
          <a
            href="#contact"
            className="rounded-lg border border-neutral-600 px-6 py-3 text-sm hover:bg-white/10 transition"
          >
            Entrar em contato
          </a>
        </div>
      </section>

      {/* SOBRE */}
      <section id="about" className="relative z-10 py-28 px-6 max-w-5xl mx-auto">
        <h2 className="text-3xl font-semibold mb-6">Sobre</h2>
        <p className="text-neutral-300 leading-relaxed">
          Desenvolvedora focada em Python, automações e aplicações web modernas,
          com atenção a detalhes, clareza de código e soluções práticas para
          problemas reais.
        </p>
      </section>

      {/* PROJETOS */}
      <section id="projects" className="relative z-10 py-28 px-6 max-w-5xl mx-auto">
        <h2 className="text-3xl font-semibold mb-10">Projetos</h2>

        <div className="grid md:grid-cols-2 gap-8">
          <Project
            title="Access Replicator 4.0"
            description="Sistema de criação de usuários e perfis, com autenticação, controle de acessos e interface moderna."
            link="https://github.com/mahbram"
            image="/projects/access-replicator.png"
          />

          <Project
            title="Automação de Planilhas"
            description="Automação em Python para leitura, validação e geração de planilhas corporativas."
            link="https://github.com/mahbram"
            image="/projects/automacao-planilhas.png"
          />
        </div>
      </section>

      {/* CONTATO */}
      <section
        id="contact"
        className="relative z-10 py-28 px-6 bg-white/5 backdrop-blur text-center"
      >
        <h2 className="text-3xl font-semibold mb-8">Contato</h2>
        <div className="flex justify-center gap-8">
          <a href="https://github.com/mahbram" target="_blank" className="hover:scale-110 transition">
            <Github size={28} />
          </a>
          <a
            href="https://www.linkedin.com/in/mariana-borges-ramos-003a7a207/"
            target="_blank"
            className="hover:scale-110 transition"
          >
            <Linkedin size={28} />
          </a>
          <a href="mailto:marianaborges03@outlook.com" className="hover:scale-110 transition">
            <Mail size={28} />
          </a>
        </div>
      </section>

      <footer className="relative z-10 py-8 text-center text-neutral-400">
        © {new Date().getFullYear()} Mariana Borges Ramos
      </footer>
    </main>
  );
}

/* ================= COMPONENTES ================= */

function TypingHello() {
  const text = "{ Olá, mundo,";
  const [displayed, setDisplayed] = useState("");
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (index < text.length) {
      const timeout = setTimeout(() => {
        setDisplayed(prev => prev + text[index]);
        setIndex(index + 1);
      }, 90);

      return () => clearTimeout(timeout);
    }
  }, [index, text]);

  return (
    <h1 className="text-4xl md:text-6xl font-bold tracking-tight flex items-center">
      <span className="text-fuchsia-500 mr-1">
        {displayed.startsWith("{") && "{"}
      </span>
      <span>{displayed.replace("{", "")}</span>
    </h1>
  );
}

function TypingName() {
  const text = "Sou a Mariana";
  const [displayed, setDisplayed] = useState("");
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (index < text.length) {
      const timeout = setTimeout(() => {
        setDisplayed(prev => prev + text[index]);
        setIndex(index + 1);
      }, 90);

      return () => clearTimeout(timeout);
    }
  }, [index, text]);

  return (
    <div className="relative inline-block">
      <span className="relative z-10 text-lg md:text-xl text-neutral-200">
        {displayed}
        <span className="ml-1 text-blue-500 animate-pulse">|</span>
      </span>
      <span className="absolute left-0 bottom-0 h-[10px] w-full bg-blue-600/40 blur-sm rounded-sm" />
    </div>
  );
}

function FrameSVG() {
  return (
    <svg
      viewBox="0 0 342 142"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-16 md:h-32 w-auto"
    >
      <rect x="14.5" y="13.5" width="312" height="114" stroke="#1B3AD3" strokeWidth="5" />
      <rect x="318.5" y="119.5" width="21" height="20" fill="#1B1E23" stroke="#1B3AD3" strokeWidth="5" />
      <rect x="2.5" y="119.5" width="21" height="20" fill="#1B1E23" stroke="#1B3AD3" strokeWidth="5" />
      <rect x="2.5" y="2.5" width="21" height="20" fill="#1B1E23" stroke="#1B3AD3" strokeWidth="5" />
      <rect x="318.5" y="2.5" width="21" height="20" fill="#1B1E23" stroke="#1B3AD3" strokeWidth="5" />
    </svg>
  );
}

function Project({
  title,
  description,
  link,
  image,
}: {
  title: string;
  description: string;
  link: string;
  image: string;
}) {
  return (
    <div className="overflow-hidden rounded-2xl bg-white/10 border border-white/10 hover:scale-[1.02] transition">
      <div className="h-40 w-full overflow-hidden">
        <img src={image} alt={title} className="h-full w-full object-cover" />
      </div>

      <div className="p-6 text-left">
        <h3 className="text-xl font-medium mb-2">{title}</h3>
        <p className="text-neutral-300 mb-4 text-sm">{description}</p>
        <a
          href={link}
          target="_blank"
          className="text-blue-400 hover:text-blue-300 underline"
        >
          Ver no GitHub →
        </a>
      </div>
    </div>
  );
}

function FloatingDotsBackground() {
  const [viewport, setViewport] = useState({ width: 0, height: 0 });
  const dots = Array.from({ length: 80 });

  useEffect(() => {
    setViewport({ width: window.innerWidth, height: window.innerHeight });
  }, []);

  if (!viewport.width) return null;

  return (
    <div className="absolute inset-0 z-0 overflow-hidden">
      {dots.map((_, i) => (
        <motion.span
          key={i}
          className="absolute block h-[4px] w-[4px] rounded-full bg-white/30"
          initial={{
            x: Math.random() * viewport.width,
            y: Math.random() * viewport.height,
            opacity: Math.random(),
          }}
          animate={{
            y: [null, Math.random() * viewport.height],
          }}
          transition={{
            duration: 10 + Math.random() * 10,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      ))}
    </div>
  );
}
