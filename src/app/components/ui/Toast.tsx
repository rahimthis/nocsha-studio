"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, AlertCircle, X } from "lucide-react";

export type ToastType = "success" | "error";

interface ToastProps {
  message: string;
  type: ToastType;
  visible: boolean;
  onClose: () => void;
}

export function Toast({
  message,
  type,
  visible,
  onClose,
}: ToastProps) {
  useEffect(() => {
    if (!visible) return;

    const timer = setTimeout(() => {
      onClose();
    }, 4000);

    return () => clearTimeout(timer);
  }, [visible, onClose]);

  const success = type === "success";

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{
            opacity: 0,
            x: 80,
            scale: 0.96,
          }}
          animate={{
            opacity: 1,
            x: 0,
            scale: 1,
          }}
          exit={{
            opacity: 0,
            x: 80,
            scale: 0.96,
          }}
          transition={{
            duration: 0.25,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="fixed top-6 right-6 z-[9999] w-[380px] overflow-hidden rounded-2xl border border-black/5 bg-white/95 backdrop-blur-xl shadow-2xl"
        >
          {/* Progress Bar */}
          <motion.div
            initial={{ scaleX: 1 }}
            animate={{ scaleX: 0 }}
            transition={{
              duration: 4,
              ease: "linear",
            }}
            style={{ originX: 0 }}
            className={`absolute top-0 left-0 h-1 w-full ${
              success ? "bg-[#62f500]" : "bg-red-500"
            }`}
          />

          <div className="flex items-start gap-4 p-5">
            <div
              className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full ${
                success
                  ? "bg-[#F5C200]/15"
                  : "bg-red-500/10"
              }`}
            >
              {success ? (
                <CheckCircle2 className="h-6 w-6 text-[#F5C200]" />
              ) : (
                <AlertCircle className="h-6 w-6 text-red-500" />
              )}
            </div>

            <div className="flex-1">
              <h3 className="text-[15px] font-semibold text-[#131929]">
                {success ? "Message Sent!" : "Something went wrong"}
              </h3>

              <p className="mt-1 text-sm leading-6 text-[#131929]/60">
                {message}
              </p>
            </div>

            <button
              onClick={onClose}
              className="rounded-lg p-1 text-[#131929]/35 transition hover:bg-black/5 hover:text-[#131929]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}