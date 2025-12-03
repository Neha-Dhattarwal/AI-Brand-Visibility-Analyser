import './globals.css'

export const metadata = {
  title: 'AI Brand Visibility Analyzer',
  description: 'Monitor your brand visibility across major AI platforms',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}

