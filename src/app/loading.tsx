'use client';

import clsx from 'clsx';
import { AiOutlineCode } from 'lucide-react';

export const LoadingPage = () => {
  return (
    <div className="flex flex-col items-center justify-center h-full">
      <h1 className="text-3xl font-bold mb-4">Loading</h1>
      <p className="text-lg text-center">Please wait...</p>
      <div className="grid grid-cols-4 gap-8 mb-8">
        {Array.from({ length: 4 }, (_, index) => (
          <div key={index} className="flex flex-col items-center justify-center animate-pulse">
            <AiOutlineCode className="text-3xl mb-4" />
            <h2 className="text-2xl font-bold mb-2">Loading...</h2>
            <p className="text-lg text-center">Loading...</p>
          </div>
        ))}
      </div>
      <div className="flex flex-col items-center justify-center mb-8">
        <h2 className="text-2xl font-bold mb-4">Loading...</h2>
        <ul>
          {Array.from({ length: 10 }, (_, index) => (
            <li key={index} className="text-lg text-center mb-2 animate-pulse">
              Loading...
            </li>
          ))}
        </ul>
      </div>
      <div className="flex flex-wrap justify-center mb-8">
        <button className={clsx('px-4 py-2 bg-blue-500 text-white rounded', 'hover:bg-blue-700')} disabled>
          Loading...
        </button>
        <button className={clsx('px-4 py-2 bg-blue-500 text-white rounded', 'hover:bg-blue-700')} disabled>
          Loading...
        </button>
      </div>
    </div>
  );
};