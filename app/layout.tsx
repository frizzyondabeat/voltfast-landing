import './globals.css';
import { Analytics } from '@vercel/analytics/next';
import { LenisProvider } from 'components/providers/lenis-provider';
import { ThemeProvider } from 'components/providers/theme-provider';
import { cn } from 'lib/utils';
import type { Metadata } from 'next';
import { Inter, Space_Grotesk, JetBrains_Mono } from 'next/font/google';

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
});

const spaceGrotesk = Space_Grotesk({
  variable: '--font-space-grotesk',
  subsets: ['latin'],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
});

const APP_URL = process.env.NEXT_PUBLIC_APP_URL || 'https://voltfast.dev';

export const metadata: Metadata = {
  metadataBase: new URL(APP_URL),
  title: {
    default: 'Voltfast CLI — Zero-Config Setup for Next.js, Vite & More',
    template: '%s | Voltfast',
  },
  description:
    'Zero-config CLI that sets up Tailwind CSS, ESLint, Prettier, git hooks, shadcn/ui and tests in Next.js, Vite, Astro, Nuxt, SvelteKit, Angular and more.',
  keywords: [
    'Voltfast CLI',
    'zero-config CLI',
    'scaffold Next.js project',
    'Next.js CLI tool',
    'React project scaffold CLI',
    'auto configure Tailwind CSS',
    'Next.js setup tool',
    'create Next.js app CLI',
    'Tailwind ESLint Prettier setup',
    'Shadcn UI setup CLI',
    'TypeScript React scaffold',
    'Astro Tailwind ESLint setup',
    'Nuxt Vue ESLint Prettier setup',
    'SvelteKit Tailwind setup CLI',
    'Angular Tailwind ESLint setup',
    'Solid Tailwind setup',
    'project health check CLI',
    'unused assets cleanup CLI',
    'npx scaffold nextjs tailwind typescript',
    'developer CLI tool',
    'project scaffolding tool',
    'file naming convention CLI',
    'kebab-case camelCase rename CLI',
    'Voltfast',
  ],
  authors: [
    {
      name: 'frizzyondabeat',
      url: 'https://github.com/frizzyondabeat',
    },
  ],
  creator: 'frizzyondabeat',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    images: [
      {
        url: `/api/og`,
        width: 1200,
        height: 630,
        alt: 'Voltfast CLI — Zero-Config Setup for Next.js, Vite & More',
      },
    ],
    type: 'website',
    locale: 'en_US',
    url: '/',
    title: 'Voltfast CLI — Zero-Config Setup for Next.js, Vite & More',
    description:
      'One command sets up Tailwind CSS, ESLint, Prettier, git hooks and shadcn/ui in Next.js, Vite, Astro, Nuxt, SvelteKit, Angular and more.',
    siteName: 'Voltfast',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Voltfast CLI — Zero-Config Setup for Next.js, Vite & More',
    description:
      'One command sets up Tailwind CSS, ESLint, Prettier, git hooks and shadcn/ui in Next.js, Vite, Astro, Nuxt, SvelteKit, Angular and more.',
    creator: '@frizzyondabeat',
  },
  verification: {
    google: 'K4geIT8fNMI29xFGOG__MLyI_3SngOull-aBvrkiZ9Q',
  },
};

const softwareAppJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'Voltfast CLI',
  applicationCategory: 'DeveloperApplication',
  operatingSystem: 'Windows, macOS, Linux',
  offers: {
    '@type': 'Offer',
    price: '0',
    priceCurrency: 'USD',
  },
  description:
    'One command sets up Tailwind CSS, ESLint, Prettier, git hooks and shadcn/ui in Next.js, Vite, Astro, Nuxt, SvelteKit, Angular and more.',
  url: APP_URL,
  downloadUrl: 'https://www.npmjs.com/package/@frizzyondabeat/volt-fast',
  installUrl: 'https://www.npmjs.com/package/@frizzyondabeat/volt-fast',
  softwareVersion: 'latest',
  keywords:
    'CLI, Next.js, Vite, React, Astro, Nuxt, Vue, SvelteKit, Svelte, Angular, Solid, Tailwind CSS, ESLint, Prettier, TypeScript, Shadcn UI',
  author: {
    '@type': 'Person',
    name: 'frizzyondabeat',
    url: 'https://github.com/frizzyondabeat',
  },
  license: 'https://opensource.org/licenses/MIT',
  isAccessibleForFree: true,
  featureList: [
    'Auto-configure Tailwind CSS',
    'Auto-configure ESLint',
    'Auto-configure Prettier',
    'Shadcn UI initialization',
    'TypeScript path aliases',
    'Framework detection: Next.js, Vite, React Router, Astro, Nuxt, Vue, SvelteKit, Svelte, Angular, SolidStart, Solid',
    'Filename convention enforcement (kebab-case, camelCase, PascalCase, snake_case)',
    'Test runner scaffolding (Vitest, Jest, Cypress)',
    'Project health check (doctor)',
    'Unused static asset detection',
    'CI mode with --check, --json and exit codes',
  ],
};

const websiteJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'Voltfast',
  url: APP_URL,
  description: 'Zero-config CLI that sets up modern frontend projects.',
  potentialAction: {
    '@type': 'SearchAction',
    target: {
      '@type': 'EntryPoint',
      urlTemplate: `${APP_URL}/docs?q={search_term_string}`,
    },
    'query-input': 'required name=search_term_string',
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
      suppressHydrationWarning
      className={cn(
        'h-full antialiased',
        inter.variable,
        spaceGrotesk.variable,
        jetbrainsMono.variable
      )}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(softwareAppJsonLd),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
      </head>
      <body className="bg-background text-foreground flex min-h-screen flex-col font-sans dark:bg-[#131313] dark:text-white">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          <LenisProvider>{children}</LenisProvider>
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}
