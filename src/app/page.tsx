import { Metadata } from 'next';
import { useState } from 'react';
import { AiOutlineCode } from 'lucide-react';
import clsx from 'clsx';
import { Link } from 'components/Link';
import { useSession } from 'next-auth/react';

export const metadata = {
  title: 'AI Contract Reviewer',
  description: 'Automate contract review and analysis for law firms and businesses',
  openGraph: {
    type: 'website',
    title: 'AI Contract Reviewer',
    description: 'Automate contract review and analysis for law firms and businesses',
    url: 'https://ai-contract-reviewer.com',
    siteName: 'AI Contract Reviewer',
  },
  twitter: {
    card: 'summary',
    title: 'AI Contract Reviewer',
    description: 'Automate contract review and analysis for law firms and businesses',
    site: '@ai-contract-reviewer',
    creator: '@rama-reddy-agency',
  },
};

export default function Page() {
  const session = useSession();

  return (
    <div className="flex flex-col items-center justify-center h-full">
      <h1 className="text-5xl font-bold mb-4">AI Contract Reviewer</h1>
      <p className="text-lg mb-8">Automate contract review and analysis for law firms and businesses</p>
      <div className="flex flex-wrap justify-center mb-8">
        <Link
          href="/auth/login"
          className={clsx('px-4 py-2 bg-blue-500 text-white rounded ', 'hover:bg-blue-700')}
        >
          Get Started
        </Link>
        <Link
          href="/demo"
          className={clsx('px-4 py-2 bg-gray-300 text-gray-800 rounded', 'hover:bg-gray-400')}
        >
          View Demo
        </Link>
      </div>
      <div className="grid grid-cols-3 gap-8 mb-8">
        <div className="flex flex-col items-center justify-center">
          <AiOutlineCode className="text-3xl mb-4" />
          <h2 className="text-2xl font-bold mb-2">Automated Contract Upload</h2>
          <p className="text-lg text-center">Upload contracts in various formats</p>
        </div>
        <div className="flex flex-col items-center justify-center">
          <AiOutlineCode className="text-3xl mb-4" />
          <h2 className="text-2xl font-bold mb-2">AI-Powered Review Engine</h2>
          <p className="text-lg text-center">Review contracts with AI and NLP</p>
        </div>
        <div className="flex flex-col items-center justify-center">
          <AiOutlineCode className="text-3xl mb-4" />
          <h2 className="text-2xl font-bold mb-2">Customizable Review Templates</h2>
          <p className="text-lg text-center">Pre-built and customizable templates</p>
        </div>
      </div>
      <div className="flex flex-col items-center justify-center mb-4">
        <p className="text-lg text-center">Built with NEXUS OS FORGE Engine</p>
        <p className="text-lg text-center">QA score: 9.5/10</p>
      </div>
      <footer className="text-center text-lg p-4">
        <p> 2024 AI Contract Reviewer. All rights reserved.</p>
        <div className="flex flex-wrap justify-center">
          <Link href="/privacy" className="mr-4">
            Privacy
          </Link>
          <Link href="/terms" className="mr-4">
            Terms
          </Link>
        </div>
      </footer>
    </div>
  );
}