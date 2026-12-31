"use client";

import { X } from "lucide-react";
import { useRouter } from "next/navigation";
import { type ReactNode, useEffect, useRef } from "react";

export function ProductDialog({ name, children }: { name: string; children: ReactNode }) {
  const router = useRouter();
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const overflow = document.documentElement.style.overflow;
    dialog.showModal();
    document.documentElement.style.overflow = "hidden";
    return () => {
      dialog.close();
      document.documentElement.style.overflow = overflow;
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      aria-label={name}
      className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto overscroll-contain bg-[#0f0d0a] p-0 text-[#f4efe6] transition-[opacity,translate] duration-300 ease-out starting:translate-y-4 starting:opacity-0 motion-reduce:transition-none"
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          event.preventDefault();
          router.back();
        }
      }}
      onCancel={(event) => {
        event.preventDefault();
        router.back();
      }}
    >
      <div className="sticky top-0 z-20 flex justify-end bg-[#0f0d0a]/85 px-[clamp(0.5rem,3vw,2.25rem)] pt-[calc(0.5rem+env(safe-area-inset-top))] pb-2 backdrop-blur-md">
        <button
          type="button"
          autoFocus
          className="inline-flex min-h-11 items-center gap-2 rounded-full px-4 font-medium hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-gold-300"
          onClick={() => router.back()}
        >
          Fechar <X aria-hidden="true" size={18} />
        </button>
      </div>
      {children}
    </dialog>
  );
}
