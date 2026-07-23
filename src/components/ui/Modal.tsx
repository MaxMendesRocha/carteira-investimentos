"use client";

import type { ReactNode } from "react";
import { X } from "lucide-react";

interface ModalProps {
  aberto: boolean;
  onFechar: () => void;
  titulo?: ReactNode;
  children: ReactNode;
}

export default function Modal({ aberto, onFechar, titulo, children }: ModalProps) {
  if (!aberto) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60" onClick={onFechar} />
      <div className="relative w-full max-w-lg rounded-2xl bg-zinc-900 border border-zinc-800 max-h-[85vh] overflow-y-auto">
        <div className="sticky top-0 bg-zinc-900 border-b border-zinc-800 p-5 flex justify-between items-center">
          {titulo}
          <button
            onClick={onFechar}
            className="h-9 w-9 rounded-full bg-zinc-800 flex items-center justify-center hover:bg-zinc-700"
          >
            <X size={18} />
          </button>
        </div>
        <div className="p-6 space-y-6">{children}</div>
      </div>
    </div>
  );
}