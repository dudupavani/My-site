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
      className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto overscroll-contain bg-white p-0 text-zinc-950"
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
      <div className="sticky top-0 z-20 flex justify-end border-b border-zinc-200 bg-white px-6 py-2">
        <button
          type="button"
          autoFocus
          className="inline-flex min-h-11 items-center gap-2 rounded-full px-4 font-medium hover:bg-zinc-100"
          onClick={() => router.back()}
        >
          Fechar <X aria-hidden="true" size={18} />
        </button>
      </div>
      {children}
    </dialog>
  );
}
