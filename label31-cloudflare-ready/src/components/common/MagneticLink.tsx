import { useRef, useState } from "react";
import { useFinePointer } from "@/hooks/use-fine-pointer";
import { usePrefersReducedMotion } from "@/hooks/use-reduced-motion";
import { cn } from "@/lib/utils";

interface MagneticWrapperProps {
  children: React.ReactNode;
  className?: string;
}

export function MagneticWrapper({ children, className }: MagneticWrapperProps) {
  const ref = useRef<HTMLDivElement>(null);
  const finePointer = useFinePointer();
  const reducedMotion = usePrefersReducedMotion();
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const active = finePointer && !reducedMotion;

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (!active || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    setOffset({
      x: 0.25 * (event.clientX - rect.left - rect.width / 2),
      y: 0.35 * (event.clientY - rect.top - rect.height / 2),
    });
  };

  const handleMouseLeave = () => {
    if (!active) return;
    setOffset({ x: 0, y: 0 });
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={
        active
          ? {
              transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
              transition:
                offset.x === 0 && offset.y === 0
                  ? "transform 0.8s cubic-bezier(0.34, 1.8, 0.64, 1)"
                  : "transform 0.35s cubic-bezier(0.16, 1, 0.3, 1)",
            }
          : undefined
      }
      className={cn("inline-block", className)}
    >
      {children}
    </div>
  );
}
