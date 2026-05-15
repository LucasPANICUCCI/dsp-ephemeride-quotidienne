// ─────────────────────────────────────────────────────────────────────────────
// DSP – Éphéméride Quotidienne · _app.tsx
// Composant racine Next.js
// ─────────────────────────────────────────────────────────────────────────────

import type { AppProps } from 'next/app';
import Head from 'next/head';
import '../styles/globals.css';

export default function App({ Component, pageProps }: AppProps) {
  return (
    <>
      <Head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#1A2B4A" />
        <meta
          name="description"
          content="DSP – Éphéméride Quotidienne : orientations journalières pour juristes et avocats"
        />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <title>DSP · Éphéméride Quotidienne</title>
      </Head>
      <Component {...pageProps} />
    </>
  );
}
