import { SessionProvider } from 'next-auth/react';
import { Toaster } from 'react-hot-toast';
import { Font } from 'next/font/google';
import globalStyles from '../app/globals.css';

const interFont = Font({
  src: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&display=swap',
  display: 'swap',
});

function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <title>AI Contract Reviewer</title>
        <meta name="description" content="Automated contract review and analysis" />
        <meta property="og:image" content="/logo.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <link rel="stylesheet" href={globalStyles} />
        {interFont.styles}
      </head>
      <body>
        <SessionProvider>
          <Toaster />
          {children}
        </SessionProvider>
      </body>
    </html>
  );
}

export default RootLayout;