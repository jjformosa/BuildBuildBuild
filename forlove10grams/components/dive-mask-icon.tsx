import type { SVGProps } from 'react'

/** Brand icon: dive mask with an upright snorkel. Inherits colour via currentColor. */
export function DiveMaskIcon({ title, ...props }: SVGProps<SVGSVGElement> & { title?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      stroke="currentColor"
      strokeWidth="4.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      {...props}
    >
      <path d="M22 15H42A8.5 8.5 0 0 1 50.5 23.5V27.5A8 8 0 0 1 42.5 35.5H38.5Q37 29.5 32 29.5Q27 29.5 25.5 35.5H21.5A8 8 0 0 1 13.5 27.5V23.5A8.5 8.5 0 0 1 22 15Z" />
      <circle cx="32" cy="48" r="5" />
      <path d="M37 48H43" />
      <path d="M27 48Q7 48 7 31V6" />
    </svg>
  )
}
