"use client";

import { useState, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";

interface DisclosureProps {
  label: string;
  children: ReactNode;
  id?: string;
  isOpen?: boolean;
  defaultOpen?: boolean;
  onToggle?: (open: boolean) => void;
  reduced?: boolean;
  className?: string;
  triggerClassName?: string;
  iconSize?: number;
}

/**
 * Accessible disclosure using CSS grid-template-rows (0fr -> 1fr) + opacity,
 * avoiding manual height: auto JS measurements across accordion opens.
 */
export function Disclosure({
  label,
  children,
  id,
  isOpen,
  defaultOpen = false,
  onToggle,
  reduced = false,
  className = "",
  triggerClassName = "spring-disclosure-trigger",
  iconSize = 15,
}: DisclosureProps) {
  const [internalOpen, setInternalOpen] = useState(defaultOpen);
  const open = isOpen !== undefined ? isOpen : internalOpen;

  const toggle = () => {
    const next = !open;
    if (isOpen === undefined) setInternalOpen(next);
    onToggle?.(next);
  };

  return (
    <div className={`editorial-disclosure ${className}`} data-open={String(open)}>
      <button
        type="button"
        className={triggerClassName}
        aria-expanded={open}
        aria-controls={id ? `panel-${id}` : undefined}
        onClick={toggle}
      >
        <span>{label}</span>
        <ChevronDown
          className={`disclosure-chevron shrink-0 ${open ? "is-open" : ""}`}
          size={iconSize}
          aria-hidden="true"
        />
      </button>
      <div
        id={id ? `panel-${id}` : undefined}
        className="disclosure-grid"
        data-reduced={String(reduced)}
        aria-hidden={!open}
      >
        <div className="disclosure-inner" inert={!open}>
          {children}
        </div>
      </div>
    </div>
  );
}
