import type { ReactNode } from "react";
import { INK } from "./art";

export const PHONE_W = 313;
export const PHONE_H = 669;

interface Props {
  index?: number;
  children: ReactNode;
  onClose?: () => void;
}

export function Phone({ children }: Props) {
  return (
    <div
      className="relative overflow-hidden bg-[#fffcfa]"
      style={{ width: PHONE_W, height: PHONE_H, borderRadius: 20, boxShadow: "0 5px 14px rgba(70,25,60,.16)", color: INK }}
    >
      <div className="absolute left-0 top-0 isolate overflow-hidden" style={{ width: PHONE_W, height: PHONE_H }}>
        {children}
      </div>

      {/* device outline sits above the content */}
      <div className="pointer-events-none absolute inset-0 z-50 rounded-[20px]" style={{ boxShadow: `inset 0 0 0 1.5px ${INK}` }} />
    </div>
  );
}
