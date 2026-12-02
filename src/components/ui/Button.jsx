export default function Button({
  children,
  href,
  variant = 'primary',
  type = 'button',
  onClick,
  className = '',
  ...rest
}) {
  const baseClass =
    variant === 'secondary' ? 'secondary-button' : 'primary-button'

  if (href) {
    return (
      <a href={href} className={`${baseClass} ${className}`.trim()} {...rest}>
        {children}
      </a>
    )
  }

  return (
    <button
      type={type}
      onClick={onClick}
      className={`${baseClass} ${className}`.trim()}
      {...rest}
    >
      {children}
    </button>
  )
}