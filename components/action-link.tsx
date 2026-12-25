import type { ComponentProps } from 'react'

const variants = {
  solid: 'bg-ink text-bg',
  outline: '',
}

export function ActionLink({
  variant = 'outline',
  ...props
}: Omit<ComponentProps<'a'>, 'className'> & { variant?: keyof typeof variants }) {
  return (
    <a
      {...props}
      className={`inline-flex min-h-13 items-center rounded-block border-2 border-ink px-5.5 font-semibold underline-offset-4 hover:underline hover:decoration-2 ${variants[variant]}`}
    />
  )
}
