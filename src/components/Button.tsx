interface ButtonProps {
  label: string;
  variant?: 'primary' | 'secondary';
  onClick?: () => void;
  href?: string;
}

const Button = ({ label, variant = 'primary', onClick, href }: ButtonProps) => {
  const base = 'inline-flex items-center justify-center rounded-full px-8 py-3 text-sm font-semibold transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-olive';
  const styles =
    variant === 'secondary'
      ? 'border border-darkgreen bg-transparent text-darkgreen hover:bg-darkgreen hover:text-cream'
      : 'bg-darkgreen text-cream shadow-soft hover:-translate-y-0.5 hover:shadow-glow';

  return href ? (
    <a href={href} className={`${base} ${styles}`} onClick={onClick}>
      {label}
    </a>
  ) : (
    <button className={`${base} ${styles}`} onClick={onClick}>
      {label}
    </button>
  );
};

export default Button;
