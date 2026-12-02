import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

type BaseProps = {
  children: React.ReactNode;
  className?: string;
  strength?: number;
};

type ButtonVariant = BaseProps &
  React.ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

type AnchorVariant = BaseProps &
  React.AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

export type MagneticButtonProps = ButtonVariant | AnchorVariant;

export function MagneticButton({
  children,
  className = '',
  strength = 0.28,
  ...rest
}: MagneticButtonProps) {
  const elementRef = useRef<HTMLElement | null>(null);
  const xToRef = useRef<gsap.QuickToFunc | null>(null);
  const yToRef = useRef<gsap.QuickToFunc | null>(null);

  useEffect(() => {
    const el = elementRef.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    xToRef.current = gsap.quickTo(el, 'x', { duration: 0.35, ease: 'power3.out' });
    yToRef.current = gsap.quickTo(el, 'y', { duration: 0.35, ease: 'power3.out' });

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const rect = el.getBoundingClientRect();
      const relX = e.clientX - (rect.left + rect.width / 2);
      const relY = e.clientY - (rect.top + rect.height / 2);
      xToRef.current?.(relX * strength);
      yToRef.current?.(relY * strength);
    };

    const handlePointerLeave = () => {
      gsap.to(el, {
        x: 0,
        y: 0,
        duration: 0.55,
        ease: 'elastic.out(1, 0.45)',
        overwrite: 'auto',
      });
    };

    el.addEventListener('pointermove', handlePointerMove);
    el.addEventListener('pointerleave', handlePointerLeave);

    return () => {
      el.removeEventListener('pointermove', handlePointerMove);
      el.removeEventListener('pointerleave', handlePointerLeave);
      gsap.set(el, { x: 0, y: 0 });
    };
  }, [strength]);

  if ('href' in rest && typeof rest.href === 'string') {
    const { href, ...anchorProps } = rest;
    return (
      <a
        ref={(node) => {
          elementRef.current = node;
        }}
        href={href}
        className={`inline-flex items-center justify-center whitespace-nowrap shrink-0 will-change-transform ${className}`}
        {...anchorProps}
      >
        {children}
      </a>
    );
  }

  const buttonProps = rest as React.ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button
      ref={(node) => {
        elementRef.current = node;
      }}
      type={buttonProps.type ?? 'button'}
      className={`inline-flex items-center justify-center whitespace-nowrap shrink-0 will-change-transform ${className}`}
      {...buttonProps}
    >
      {children}
    </button>
  );
}
