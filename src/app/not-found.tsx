'use client';

import clsx from 'clsx';
import { AiOutlineCode } from 'lucide-react';
import { Link } from 'components/Link';

export const NotFoundPage = () => {
  return (
    <div className="flex flex-col items-center justify-center h-full">
      <h1 className="text-5xl font-bold mb-4">404</h1>
      <p className="text-lg text-center mb-8">Page not found</p>
      <p className="text-lg text-center mb-8">The page you are looking for does not exist.</p>
      <Link href="/" className={clsx('px-4 py-2 bg-blue-500 text-white rounded', 'hover:bg-blue-700')}>
        Go Home
      </Link>
    </div>
  );
};