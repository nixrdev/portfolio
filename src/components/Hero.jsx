/* eslint-disable react/prop-types */
import myphoto from "../assets/myphoto.webp";
import { FileText, MapPin } from "lucide-react";
import { FaGithub, FaLinkedin, FaXTwitter } from "react-icons/fa6";
import { SiPeerlist } from "react-icons/si";
import { motion } from "framer-motion";
import EmailLink from "./EmailLink";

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
  return (
    <div className="w-full space-y-6">
      <header className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-x-4 gap-y-4 sm:gap-x-6">
        <div className="-rotate-3 rounded-md border border-[#d1bb9f] bg-[#f2e2cb] p-1.5 pb-2.5 shadow-sm sm:p-2 sm:pb-3.5">
          <img
            src={myphoto}
            alt="Nishant Raj"
            width={240}
            height={240}
            fetchPriority="high"
            loading="eager"
            decoding="async"
            className="h-24 w-24 rounded-sm object-cover sm:h-36 sm:w-36"
          />
        </div>
        <div className="min-w-0">
          <h1 className="hero-gradient -mb-[0.08em] pb-[0.2em] font-hand text-[clamp(2.15rem,10vw,3rem)] font-normal leading-[1.15] tracking-[-0.025em] sm:text-7xl md:text-[5.25rem]">
            Nishant Raj
          </h1>
          <p className="text-sm font-semibold text-paper/70">
            Product engineer · Open-source contributor
          </p>
          <p className="mt-2 flex items-center gap-1.5 text-xs font-bold tracking-wide">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-red-500" aria-hidden="true" />
            Based in 🇮🇳 India
          </p>
        </div>
        <p className="col-span-2 flex flex-wrap items-center gap-x-2 gap-y-2 text-[1.0625rem] font-bold lowercase min-[360px]:gap-x-4">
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
                  {Icon && <Icon className="size-[1.125rem] shrink-0" aria-hidden="true" style={{ color }} />}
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

      <div className="max-w-[76ch] space-y-3">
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
      </div>

      <div className="flex flex-col items-start gap-x-3 gap-y-2 sm:flex-row sm:items-center">
        <p className="flex min-w-0 items-center gap-1 font-note text-2xl font-medium leading-none text-[var(--hero-gradient-via)] sm:order-last sm:text-3xl">
          <svg aria-hidden="true" className="h-7 w-10 shrink-0 -rotate-90 sm:rotate-0" viewBox="0 0 38 26" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
            <path d="M35 5C27 19 14 21 3 10M3 10l10 1M3 10l2 9" />
          </svg>
          <span className="-rotate-2">Have a project in mind? Let&apos;s talk.</span>
        </p>
        <EmailLink />
      </div>
    </div>
  );
};

export default Hero;
