import type { Metadata } from 'next';
import Script from 'next/script';
import './globals.css';

export const metadata: Metadata = {
  title: 'Ganesan Chittharanjan: Founder, AI Builder and Partnerships Leader',
  description:
    'Portfolio of Ganesan Chittharanjan, Founder and AI Builder at Nurture Next Consulting LLC in the San Francisco Bay Area.',
  openGraph: {
    type: 'website',
    title: 'Ganesan Chittharanjan: Founder, AI Builder and Partnerships Leader',
    description:
      'Founder and AI Builder at Nurture Next Consulting LLC. Enterprise AI automation, strategic partnerships, and product leadership.',
  },
  twitter: {
    card: 'summary_large_image',
  },
  icons: {
    icon: '/favicon.svg',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-type="service"
      data-radius="soft"
      data-buttons="tonal"
      data-motion=""
    >
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        <meta name="theme-color" content="#eef0f3" />
        <meta name="site-kind" content="other" />
        <meta name="page-type" content="service" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Onest:wght@400..700&display=swap"
          rel="stylesheet"
        />
        <link rel="stylesheet" href="/assets/system.css" />
        <link rel="stylesheet" href="/assets/ui/cards.css" />
        <link rel="stylesheet" href="/assets/motion/motion.css" />
        <link rel="stylesheet" href="/assets/backgrounds/backgrounds.css" />
        <link rel="stylesheet" href="/assets/layout/layout.css" />
        <link rel="stylesheet" href="/assets/icons/icon.css" />
        <link rel="stylesheet" href="/assets/diagrams/diagram.css" />
        <link rel="stylesheet" href="/assets/moments/word-highlight/moment.css" />
        <style>{`
          :root {
            --p-bg: #eef0f3; --p-surface: #e2e5ea; --p-ink: #0b0c0e; --p-muted: #5d6470;
            --p-accent: #1f2de6; --p-accent-ink: #ffffff; --p-action: #1f2de6; --p-action-ink: #ffffff;
            --p-inv-bg: #0b0c0e; --p-inv-surface: #17181a; --p-inv-ink: #eef0f3; --p-inv-muted: #8e8f92;
            --p-inv-accent: #eef0f3; --p-inv-accent-ink: #0b0c0e; --p-inv-action: #eef0f3; --p-inv-action-ink: #0b0c0e;
            --font-display: "Onest", system-ui, sans-serif;
            --font-text: "Onest", system-ui, sans-serif;
            --display-weight: 400;
            --display-tracking: -0.035em;
            --display-tracking-xl: -0.04em;
          }
        `}</style>
        <script
          dangerouslySetInnerHTML={{
            __html: `document.documentElement.classList.add('m-enter','mo-js');setTimeout(()=>{document.documentElement.classList.add('m-enter-done','mo-safe')},700);`,
          }}
        />
        <link rel="modulepreload" href="/assets/moments/moments.js" />
        <link rel="modulepreload" href="/assets/moments/lib.js" />
        <link rel="modulepreload" href="/assets/moments/word-highlight/moment.js" />
      </head>
      <body>
        {/* type: service | deal: hero statement, nav-split, footer-columns, close-type, rhythm space, buttons tonal, mark initial | moment: word-highlight (#about) */}
        {children}
        <Script src="/assets/system.js" type="module" strategy="afterInteractive" />
        <Script src="/assets/motion/motion.js" type="module" strategy="afterInteractive" />
        <Script src="/assets/layout/layout.js" type="module" strategy="afterInteractive" />
        <Script src="/assets/diagrams/mount.js" type="module" strategy="afterInteractive" />
        <Script src="/assets/moments/moments.js" type="module" strategy="afterInteractive" />
      </body>
    </html>
  );
}
