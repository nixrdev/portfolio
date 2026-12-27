import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const EMAIL = "nraj02415@gmail.com";
const COMPOSE_URL = `https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL}`;

export default function EmailLink() {
  const [copied, setCopied] = useState(false);

  const handleClick = (event) => {
    try {
      event.preventDefault();
      navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 1400);
      window.open(COMPOSE_URL, "_blank", "noopener,noreferrer");
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <div className="relative inline-flex shrink-0 items-center gap-2">
      <motion.a
        href={COMPOSE_URL}
        target="_blank"
        rel="noopener noreferrer"
        onClick={handleClick}
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.96 }}
        transition={{ type: "spring", stiffness: 500, damping: 18 }}
        className="inline-flex items-center gap-1.5 font-black lowercase underline decoration-1 underline-offset-4"
      >
        {EMAIL}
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
  );
}
