'use client';

import { useState } from 'react';
import { cn } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { Lucide } from 'lucide-react';
import { Button, Avatar } from '../ui';

interface HeaderProps {
  children: React.ReactNode;
}

const Header = ({ children }: HeaderProps) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleToggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const className = cn([
    'fixed',
    'top-0',
    'left-0',
    'z-10',
    'w-full',
    'bg-white',
    'shadow-md',
    'py-2',
    'px-4',
    'flex',
    'justify-between',
    'items-center',
  ]);

  return (
    <header className={className}>
      <div className="flex items-center">
        <Lucide icon="logo" size={24} />
        <span className="ml-2 text-lg font-bold">AI Contract Reviewer</span>
      </div>
      <nav className="hidden sm:flex items-center">
        <Button variant="primary" size="md">
          Dashboard
        </Button>
        <Button variant="primary" size="md">
          Settings
        </Button>
      </nav>
      <div className="flex items-center">
        <Avatar image="/avatar.png" initials="JD" />
        <span className="ml-2 text-muted">John Doe</span>
        <Button variant="primary" size="md" onClick={handleToggleMobileMenu}>
          <Lucide icon="menu" size={16} />
        </Button>
      </div>
      {mobileMenuOpen && (
        <div className="fixed top-0 left-0 z-10 w-full h-full bg-black bg-opacity-50">
          <div className="absolute top-0 left-0 w-full h-full bg-white p-4">
            <nav className="flex flex-col items-center">
              <Button variant="primary" size="md">
                Dashboard
              </Button>
              <Button variant="primary" size="md">
                Settings
              </Button>
            </nav>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;