"use client";

import { motion } from "motion/react";
import { PiWhatsappLogo } from "react-icons/pi";
import { cn } from "@/lib/utils";

interface WhatsAppButtonProps {
  number: string;
  message?: string;
  enabled?: boolean;
}

export function WhatsAppButton({
  number,
  message = "",
  enabled = true,
}: WhatsAppButtonProps) {
  if (!enabled) return null;

  const cleanNumber = number.replace(/[^0-9+]/g, "");
  const href = `https://wa.me/${cleanNumber}${message ? `?text=${encodeURIComponent(message)}` : ""}`;

  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp"
      className={cn(
        "fixed bottom-4 right-4 z-50 flex size-14 items-center justify-center rounded-full shadow-lg transition-shadow hover:shadow-xl sm:bottom-6 sm:right-6",
        "bg-[#25D366] text-white"
      )}
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1, type: "spring", stiffness: 260, damping: 20 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
    >
      <PiWhatsappLogo className="size-6" />
      {/* Pulse ring animation */}
      <motion.span
        className="absolute inset-0 rounded-full bg-[#25D366]"
        initial={{ scale: 1, opacity: 0.5 }}
        animate={{ scale: 1.5, opacity: 0 }}
        transition={{
          duration: 1.5,
          repeat: 2,
          ease: "easeOut",
          delay: 1.5,
        }}
      />
    </motion.a>
  );
}
