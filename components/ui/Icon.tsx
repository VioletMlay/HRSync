interface IconProps {
  name: string
  className?: string
  size?: number
}

export default function Icon({ name, className = '', size = 24 }: IconProps) {
  return (
    <span
      className={`material-symbols-outlined select-none ${className}`}
      style={{ fontSize: size }}
      aria-hidden="true"
    >
      {name}
    </span>
  )
}
