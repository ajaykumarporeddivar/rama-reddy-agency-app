'use client';

import { useState, useEffect } from 'react';
import { cn } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { Lucide } from 'lucide-react';
import { Button, Avatar } from '../ui';

interface SidebarProps {
  children: React.ReactNode;
}

const Sidebar = ({ children }: SidebarProps) => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const storedIsCollapsed = localStorage.getItem('isCollapsed');
    if (storedIsCollapsed) {
      setIsCollapsed(storedIsCollapsed === 'true');
    }
  }, []);

  const handleToggleCollapse = () => {
    setIsCollapsed(!isCollapsed);
    localStorage.setItem('isCollapsed', String(!isCollapsed));
  };

  const handleToggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const className = cn([
    'fixed',
    'top-0',
    'left-0',
    'z-10',
    'h-full',
    'bg-white',
    'shadow-md',
    'py-2',
    'px-4',
    'flex',
    'flex-col',
    {
      'w-64': !isCollapsed,
      'w-16': isCollapsed,
    },
  ]);

  return (
    <aside className={className}>
      <div className="flex items-center justify-between">
        <Lucide icon="menu" size={24} />
        <Button variant="primary" size="md" onClick={handleToggleCollapse}>
          <Lucide icon="chevron-left" size={16} />
        </Button>
      </div>
      <nav className="flex-1 flex flex-col">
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
      <div className="mt-auto">
        <Button variant="primary" size="md">
          Upgrade Plan
        </Button>
      </div>
    </aside>
  );
};

export default Sidebar;