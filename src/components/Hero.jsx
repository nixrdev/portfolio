/* eslint-disable react/prop-types */
import myphoto from "../assets/myphoto.webp";
import { FileText, MapPin } from "lucide-react";
import { FaGithub, FaLinkedin, FaXTwitter } from "react-icons/fa6";
import { SiPeerlist } from "react-icons/si";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

const ICONS = {
  Resume: FileText,
  LinkedIn: FaLinkedin,
  GitHub: FaGithub,
  X: FaXTwitter,
  "x.com": FaXTwitter,
  Peerlist: SiPeerlist,
};

const ICON_COLORS = {
  Resume: "var(--icon-resume)",
  LinkedIn: "#0A66C2",
  Peerlist: "#00AA45",
};

const Hero = ({ profileLinks }) => {
  const [copied, setCopied] = useState(false);

  return (
    <div className="w-full space-y-7">
      <header className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-x-4 gap-y-4 sm:gap-x-6 sm:gap-y-3">
        <img
          src={myphoto}
          alt="Nishant Raj"
          width={240}
          height={240}
          fetchPriority="high"
          loading="eager"
          decoding="async"
          className="h-24 w-24 rounded-2xl border border-line/60 object-cover sm:row-span-2 sm:h-32 sm:w-32"
        />
        <div className="min-w-0 sm:self-end">
          <h1 className="hero-gradient pb-[0.2em] font-hand text-[clamp(2.15rem,10vw,3rem)] font-normal leading-[1.15] tracking-[-0.025em] sm:text-7xl md:text-[5.25rem]">
            Nishant Raj
          </h1>
          <p className="mt-2 text-sm font-semibold text-paper/70">
            Product engineer · Open-source contributor
          </p>
        </div>
        <p className="col-span-2 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm font-bold lowercase sm:col-span-1 sm:col-start-2 sm:self-start">
          {profileLinks?.map((item) => {
            const Icon = ICONS[item.label];
            const color = ICON_COLORS[item.label] || "currentColor";
            const isX = item.label === "x.com" || item.label === "X";
            return (
              <span key={item.label} className="inline-flex shrink-0 items-center gap-1.5">
                <motion.a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.12, y: -2 }}
                  whileTap={{ scale: 0.94 }}
                  transition={{ type: "spring", stiffness: 520, damping: 14 }}
                  className="inline-flex items-center gap-1.5 underline decoration-1 underline-offset-4 will-change-transform"
                >
                  {Icon && <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" style={{ color }} />}
                  {item.label}
                </motion.a>
                {isX && (
                  <span aria-hidden="true" className="pointer-events-none inline-flex select-none items-center gap-1 text-[var(--hero-gradient-via)]">
                    <svg className="h-7 w-10 shrink-0" viewBox="0 0 38 26" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M35 5C27 19 14 21 3 10M3 10l10 1M3 10l2 9" />
                    </svg>
                    <span className="-rotate-6 whitespace-nowrap font-note text-3xl font-normal leading-none">find me here</span>
                  </span>
                )}
              </span>
            );
          })}
        </p>
      </header>

      <div className="space-y-4">
        <p>
          I work as a product engineer at a startup and take on independent
          projects for companies, with a focus on{" "}
          <strong className="font-semibold">AI automation and software development.</strong>
        </p>
        <p>
          I believe in bringing ideas to life with care, using whatever technology
          best serves the product.
        </p>
        <p>
          I love using and contributing to open-source projects. I also build
          personal projects and read widely about technology.
        </p>
        <p className="flex items-center gap-1.5 text-xs font-bold tracking-wide">
          <MapPin className="h-3.5 w-3.5 shrink-0 text-red-500" aria-hidden="true" />
          Based in 🇮🇳 India
        </p>
      </div>

      <div id="contact" className="flex scroll-mt-16 flex-col items-start gap-x-3 gap-y-2 sm:flex-row sm:items-center">
        <p className="flex min-w-0 items-center gap-1 font-note text-2xl font-medium leading-none text-[var(--hero-gradient-via)] sm:order-last sm:text-3xl">
          <svg aria-hidden="true" className="h-7 w-10 shrink-0 -rotate-90 sm:rotate-0" viewBox="0 0 38 26" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
            <path d="M35 5C27 19 14 21 3 10M3 10l10 1M3 10l2 9" />
          </svg>
          <span className="-rotate-2">Have a project in mind? Let&apos;s talk.</span>
        </p>
        <div className="relative inline-flex items-center gap-2">
          <motion.a
            href="https://mail.google.com/mail/?view=cm&fs=1&to=nraj02415@gmail.com"
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => {
              try {
                e.preventDefault();
                navigator.clipboard.writeText("nraj02415@gmail.com");
                setCopied(true);
                setTimeout(() => setCopied(false), 1400);
                window.open("https://mail.google.com/mail/?view=cm&fs=1&to=nraj02415@gmail.com", "_blank", "noopener,noreferrer");
              } catch {
                window.location.href = "mailto:nraj02415@gmail.com";
              }
            }}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            transition={{ type: "spring", stiffness: 500, damping: 18 }}
            className="inline-flex items-center gap-1.5 font-black lowercase underline decoration-1 underline-offset-4"
          >
            nraj02415@gmail.com
            <motion.span
              animate={{ scale: copied ? 1.15 : 1 }}
              transition={{ type: "spring", stiffness: 600, damping: 12 }}
              className="text-[10px] opacity-60"
              aria-hidden="true"
            >
              {copied ? "✓" : "↗"}
            </motion.span>
          </motion.a>
          <AnimatePresence>
            {copied && (
              <motion.span
                initial={{ opacity: 0, y: 6, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 4, scale: 0.95 }}
                transition={{ type: "spring", stiffness: 500, damping: 18 }}
                className="rounded-full bg-paper px-2.5 py-1 text-[10px] font-black uppercase tracking-wide text-ink"
              >
                Copied
              </motion.span>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default Hero;
