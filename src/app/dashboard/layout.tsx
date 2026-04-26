import { auth } from 'next-auth/react';
import { useRouter } from 'next/router';
import clsx from 'clsx';
import { AiOutlineMenu } from 'lucide-react';
import { useSession } from 'next-auth/react';
import { Sidebar } from 'components/Sidebar';

export const Layout = ({ children, session }) => {
  const router = useRouter();

  if (!session) {
    router.push('/auth/login');
  }

  return (
    <div className="flex flex-col items-center justify-center h-full">
      <div className="flex flex-row justify-between h-full">
        <Sidebar session={session} />
        <main className="flex-1 p-4">{children}</main>
      </div>
    </div>
  );
};