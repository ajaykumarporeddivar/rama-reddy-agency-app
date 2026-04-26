import { cn } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { Lucide } from 'lucide-react';

const cn = (classNames: string[]) => twMerge(classNames);

interface ButtonProps {
  variant: 'primary' | 'secondary' | 'outline' | 'ghost' | 'destructive';
  size: 'sm' | 'md' | 'lg';
  loading?: boolean;
  disabled?: boolean;
  children: React.ReactNode;
}

const Button = ({ variant, size, loading, disabled, children }: ButtonProps) => {
  const className = cn([
    'rounded',
    'py-2',
    'px-4',
    'text-center',
    {
      'bg-primary text-primary-foreground': variant === 'primary',
      'bg-secondary text-secondary-foreground': variant === 'secondary',
      'border border-border': variant === 'outline',
      'bg-transparent text-muted': variant === 'ghost',
      'bg-destructive text-destructive-foreground': variant === 'destructive',
    },
    {
      'py-1': size === 'sm',
      'py-2': size === 'md',
      'py-3': size === 'lg',
    },
  ]);

  return (
    <button className={className} disabled={disabled || loading}>
      {loading && <Lucide icon="spinner" size={16} />}
      {children}
    </button>
  );
};

interface InputProps {
  label: string;
  error?: string;
  helperText?: string;
  startIcon?: React.ReactNode;
  endIcon?: React.ReactNode;
  children: React.ReactNode;
}

const Input = ({ label, error, helperText, startIcon, endIcon, children }: InputProps) => {
  const className = cn([
    'rounded',
    'py-2',
    'px-4',
    'text-center',
    {
      'border border-border': error,
    },
  ]);

  return (
    <div className={className}>
      <label>{label}</label>
      {startIcon && <span className="absolute left-2">{startIcon}</span>}
      {children}
      {endIcon && <span className="absolute right-2">{endIcon}</span>}
      {error && <p className="text-red-500">{error}</p>}
      {helperText && <p className="text-muted">{helperText}</p>}
    </div>
  );
};

interface CardProps {
  children: React.ReactNode;
}

const Card = ({ children }: CardProps) => {
  const className = cn(['rounded', 'py-2', 'px-4', 'text-center']);

  return <div className={className}>{children}</div>;
};

interface CardHeaderProps {
  children: React.ReactNode;
}

const CardHeader = ({ children }: CardHeaderProps) => {
  const className = cn(['rounded', 'py-2', 'px-4', 'text-center', 'bg-primary', 'text-primary-foreground']);

  return <div className={className}>{children}</div>;
};

interface CardContentProps {
  children: React.ReactNode;
}

const CardContent = ({ children }: CardContentProps) => {
  const className = cn(['rounded', 'py-2', 'px-4', 'text-center']);

  return <div className={className}>{children}</div>;
};

interface CardFooterProps {
  children: React.ReactNode;
}

const CardFooter = ({ children }: CardFooterProps) => {
  const className = cn(['rounded', 'py-2', 'px-4', 'text-center']);

  return <div className={className}>{children}</div>;
};

interface BadgeProps {
  variant: 'default' | 'success' | 'warning' | 'error' | 'outline';
  children: React.ReactNode;
}

const Badge = ({ variant, children }: BadgeProps) => {
  const className = cn([
    'rounded',
    'py-1',
    'px-2',
    'text-center',
    {
      'bg-primary text-primary-foreground': variant === 'default',
      'bg-success text-success-foreground': variant === 'success',
      'bg-warning text-warning-foreground': variant === 'warning',
      'bg-error text-error-foreground': variant === 'error',
      'border border-border': variant === 'outline',
    },
  ]);

  return <span className={className}>{children}</span>;
};

interface SpinnerProps {
  size: number;
}

const Spinner = ({ size }: SpinnerProps) => {
  return <Lucide icon="spinner" size={size} />;
};

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
}

const Modal = ({ isOpen, onClose, children }: ModalProps) => {
  if (!isOpen) return null;

  return (
    <div className="fixed top-0 left-0 z-10 flex items-center justify-center w-full h-full bg-black bg-opacity-50">
      <div className="relative rounded bg-white p-4">
        {children}
        <button className="absolute top-2 right-2" onClick={onClose}>
          <Lucide icon="x" size={16} />
        </button>
      </div>
    </div>
  );
};

interface AvatarProps {
  image: string;
  initials: string;
}

const Avatar = ({ image, initials }: AvatarProps) => {
  return (
    <div className="rounded-full bg-gray-200 p-2">
      {image && <img src={image} alt="Avatar" />}
      {!image && <span className="text-muted">{initials}</span>}
    </div>
  );
};

interface SkeletonProps {
  children: React.ReactNode;
}

const Skeleton = ({ children }: SkeletonProps) => {
  return (
    <div className="animate-pulse">
      <div className="bg-gray-200 rounded p-2">{children}</div>
    </div>
  );
};

export { Button, Input, Card, CardHeader, CardContent, CardFooter, Badge, Spinner, Modal, Avatar, Skeleton };