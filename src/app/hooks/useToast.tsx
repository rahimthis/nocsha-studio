// hooks/useToast.ts
"use client";

import { useCallback, useState } from "react";
import { ToastType } from "../components/ui/Toast";
interface ToastState {
  visible: boolean;
  title: string;
  message: string;
  type: ToastType;
}

export function useToast() {
  const [toast, setToast] = useState<ToastState>({
    visible: false,
    title: "",
    message: "",
    type: "success",
  });

  const showToast = useCallback(
    (
      type: ToastType,
      message: string,
      title?: string
    ) => {
      setToast({
        visible: true,
        type,
        message,
        title:
          title ??
          (type === "success"
            ? "Message Sent!"
            : "Something went wrong"),
      });
    },
    []
  );

  const hideToast = useCallback(() => {
    setToast((prev) => ({
      ...prev,
      visible: false,
    }));
  }, []);

  return {
    toast,
    showToast,
    hideToast,
  };
}