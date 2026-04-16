import type { Metadata } from 'next'
import './globals.css'

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://muhammadwaqas.dev';

export const metadata: Metadata = {
  title: 'Muhammad Waqas — Full Stack & Zoho ONE Developer | Manager & Technical Team Lead',
  description: 'Muhammad Waqas — Experienced Full Stack & Zoho ONE Developer, Manager & Technical Team Lead. Specialized in Zoho CRM, Zoho Creator, Deluge, REST API, MERN Stack, and Enterprise Automation Solutions.',
  keywords: [
    'Muhammad Waqas', 'Zoho Developer', 'Zoho CRM Expert', 'Zoho ONE Suite',
    'Full Stack Developer', 'MERN Stack Developer', 'Technical Team Lead',
    'Zoho Implementation', 'Zoho Creator', 'Deluge Script', 'Business Automation',
  ],
  metadataBase: new URL(baseUrl),
  applicationName: 'Muhammad Waqas Portfolio',
  creator: 'Muhammad Waqas',
  openGraph: {
    type: 'profile',
    url: baseUrl,
    title: 'Muhammad Waqas — Full Stack & Zoho ONE Developer',
    description: 'Expert in Zoho ONE Suite, Enterprise Automation, MERN Stack and API Integration.',
    siteName: 'Muhammad Waqas Portfolio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Muhammad Waqas — Full Stack & Zoho ONE Developer',
    description: 'Expert in Zoho ONE Suite, Enterprise Automation & MERN Stack Development',
  },
  icons: {
    icon: [
      { url: '/icon-light-32x32.png', media: '(prefers-color-scheme: light)' },
      { url: '/icon-dark-32x32.png', media: '(prefers-color-scheme: dark)' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-icon.png',
  },
  robots: { index: true, follow: true },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const schemaData = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Muhammad Waqas',
    url: baseUrl,
    jobTitle: 'Manager & Technical Team Lead | Full Stack & Zoho ONE Developer',
    sameAs: ['https://www.linkedin.com/in/muhammadwaqas44'],
    knowsAbout: [
      'Zoho CRM', 'Zoho ONE Suite', 'Zoho Creator', 'Deluge Script',
      'REST API Integration', 'MERN Stack', 'JavaScript', 'Python',
    ],
    worksFor: { '@type': 'Organization', name: 'Hallek Technology' },
  };

  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=JetBrains+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css"
          integrity="sha512-DTOQO9RWCH3ppGqcWaEA1BIZOC6xxalwEsw9c2QQeAIftl+Vegovlnee1c9QX4TctnWMn13TZye+giMm8e2LwA=="
          crossOrigin="anonymous"
          referrerPolicy="no-referrer"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
          suppressHydrationWarning
        />
      </head>
      <body>
        {children}
      </body>
    </html>
  )
}
