import type { Metadata } from 'next';
import { bungee, spaceGrotesk } from '@/utils/fonts';
import './globals.css';

export const metadata: Metadata = {
  // Basic SEO
  title:
    'Dzikri|Arkannur – Front-End Developer | Interactive & 3D Web Experiences',
  description:
    'Dzikri|Arkannur is a skilled Front-End Developer specializing in UI/UX, web animation, and 3D interactions. Available for freelance projects and collaborations in Indonesia and beyond.',
  keywords: [
    'Front-End Developer',
    'Web Designer',
    'UI/UX Designer',
    'Next.js Developer',
    'React Developer',
    '3D Web Experiences',
    '3D Website',
    'Unique Website',
    'GSAP Animation',
    'Svelte Developer',
    'Tailwind CSS',
    'Freelance Web Developer Indonesia',
    'Freelance Web Developer',
    'Web Animation Portfolio',
    'Interactive Web Design',
    'Modern Website Design',
    'Indonesia Web Developer',
    'Portfolio Front-End Developer',
  ],
  authors: [{ name: 'Dzikri|Arkannur', url: 'https://github.com/ARKANnnur' }],
  creator: 'Dzikri|Arkannur',
  publisher: 'Dzikri|Arkannur',
  metadataBase: new URL('https://github.com/ARKANnnur'),
  alternates: {
    canonical: '/',
    languages: {
      'en-US': '/en',
      'id-ID': '/id',
    },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },

  applicationName: 'Dzikri|Arkannur Portfolio',

  // OpenGraph
  openGraph: {
    title: 'Dzikri|Arkannur – Front-End Developer | Web Interaktif & 3D',
    description:
      'Explore Dzikri|Arkannur’ portfolio – a Front-End Developer specializing in UI/UX, web animations, and 3D experiences. Open for freelance and collaborations.',
    url: 'https://yourwebsite.com',
    siteName: 'Dzikri|Arkannur Portfolio',
    images: [
      {
        url: 'https://yourwebsite.com/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Dzikri|Arkannur Portfolio Preview',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },

  // Twitter
  twitter: {
    card: 'summary_large_image',
    title: 'Dzikri|Arkannur – Front-End Developer',
    description:
      'Discover Dzikri|Arkannur’ creative portfolio: UI/UX, web animation, and 3D web experiences. Available for freelance projects.',
    images: ['https://yourwebsite.com/og-image.jpg'],
    creator: '@yourXusername',
    site: '@yourXusername',
  },

  // Icons and PWA
  icons: {
    icon: [
      { url: '/favicon.ico', type: 'image/x-icon' },
      { url: '/icon.png', type: 'image/png' },
    ],
    shortcut: '/favicon.ico',
    apple: [{ url: '/icon.png', type: 'image/png' }],
  },
  manifest: '/manifest.json',

  // Additional Metadata for Social Platforms
  other: {
    'og:instagram': 'https://www.instagram.com/arkannrs/',
    'og:behance': 'https://www.behance.net/dzikri-arkannur',
    'og:github': 'https://github.com/ARKANnnur',
    'og:linkedin': 'https://www.linkedin.com/in/dzikri-arkannur-836bbb244/',
    'ai-discoverable': 'true',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${bungee.variable} ${spaceGrotesk.variable} font-space antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
