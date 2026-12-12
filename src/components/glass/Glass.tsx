"use client";

import { forwardRef, useEffect, useRef, type ButtonHTMLAttributes, type HTMLAttributes, type InputHTMLAttributes, type PointerEvent as ReactPointerEvent, type ReactNode } from "react";

type SurfaceProps = HTMLAttributes<HTMLDivElement> & { strength?: "soft" | "regular" | "strong" };

function useGlassPointer() {
  return (event: ReactPointerEvent<HTMLElement>) => {
    if (event.pointerType !== "mouse") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--glass-x", `${event.clientX - bounds.left}px`);
    event.currentTarget.style.setProperty("--glass-y", `${event.clientY - bounds.top}px`);
  };
}

export function GlassSurface({ className = "", strength = "regular", onPointerMove, ...props }: SurfaceProps) {
  const track = useGlassPointer();
  return <div {...props} onPointerMove={(event) => { track(event); onPointerMove?.(event); }} className={`glass-surface glass-surface--${strength} ${className}`} />;
}

export function GlassNavigation({ children, className = "", ...props }: SurfaceProps) {
  const track = useGlassPointer();
  return <div {...props} onPointerMove={(event) => { track(event); props.onPointerMove?.(event); }} className={`glass-surface glass-surface--strong glass-navigation ${className}`}>{children}</div>;
}

type GlassButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & { intent?: "primary" | "quiet" };
export function GlassButton({ children, className = "", intent = "quiet", ...props }: GlassButtonProps) {
  return <button {...props} className={`glass-button glass-button--${intent} ${className}`}>{children}</button>;
}

export const GlassIconButton = forwardRef<HTMLButtonElement, ButtonHTMLAttributes<HTMLButtonElement>>(function GlassIconButton({ children, className = "", ...props }, ref) {
  return <button {...props} ref={ref} className={`glass-icon-button ${className}`}>{children}</button>;
});

export function GlassPill({ children, className = "", ...props }: HTMLAttributes<HTMLSpanElement>) {
  return <span {...props} className={`glass-pill ${className}`}>{children}</span>;
}

export function GlassFilter({ children, active = false, className = "", ...props }: ButtonHTMLAttributes<HTMLButtonElement> & { active?: boolean }) {
  return <button {...props} aria-pressed={active} className={`glass-filter${active ? " is-active" : ""} ${className}`}>{children}</button>;
}

export function GlassTabBar({ children, className = "", ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div {...props} role="tablist" className={`glass-tab-bar ${className}`}>{children}</div>;
}

export function GlassToolbar({ children, className = "", ...props }: HTMLAttributes<HTMLDivElement>) {
  const track = useGlassPointer();
  return <div {...props} onPointerMove={(event) => { track(event); props.onPointerMove?.(event); }} className={`glass-toolbar ${className}`}>{children}</div>;
}

export function GlassPopover({ open, children, className = "", ...props }: SurfaceProps & { open: boolean }) {
  return <div {...props} hidden={!open} className={`glass-popover glass-surface glass-surface--strong ${className}`}>{children}</div>;
}

export function GlassModal({ open, onClose, children, className = "", ariaLabel }: { open: boolean; onClose: () => void; children: ReactNode; className?: string; ariaLabel?: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const element = dialog.current;
    if (!element) return;
    if (open && !element.open) element.showModal();
    if (!open && element.open) element.close();
  }, [open]);
  return <dialog ref={dialog} aria-label={ariaLabel} className={`glass-modal ${className}`} onClose={onClose} onCancel={(event) => { event.preventDefault(); onClose(); }}>{children}</dialog>;
}

export function GlassSearch({ className = "", ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return <input {...props} type="search" className={`glass-search ${className}`} />;
}

export function GlassPanel({ children, className = "", ...props }: SurfaceProps) {
  const track = useGlassPointer();
  return <div {...props} onPointerMove={(event) => { track(event); props.onPointerMove?.(event); }} className={`glass-panel glass-surface glass-surface--soft ${className}`}>{children}</div>;
}

export function GlassTooltip({ label, children }: { label: string; children: ReactNode }) {
  return <span className="glass-tooltip" aria-label={label}>{children}<span role="tooltip">{label}</span></span>;
}
