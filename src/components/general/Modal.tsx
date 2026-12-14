import { useEffect, useRef, type ReactNode } from "react";

interface Props {
  open: boolean;
  onClose: () => void;
  width?: number;
  height?: number;
  children: ReactNode;
}

export const Modal = ({
  open,
  onClose,
  width = 60,
  height = 55,
  children,
}: Props) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) onClose();
    };

    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      ref={ref}
      style={{
        position: "fixed",
        top: "50%",
        left: "50%",
        transform: "translate(-50%, -50%)",
        width: `${width}%`,
        height: `${height}%`,
        overflowY: "auto",
        backgroundColor: "white",
        borderColor: "black",
      }}
      className="border-2"
    >
      {children}
    </div>
  );
};
