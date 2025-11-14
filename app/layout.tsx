import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Agentic Coach ? Productivity + Health',
  description: 'A personal dashboard to guide productivity and health with AI.',
  icons: [{ rel: 'icon', url: '/favicon.ico' }],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gray-50">
        <div className="container-page py-8">
          <header className="mb-8">
            <h1 className="text-3xl font-bold tracking-tight">Agentic Coach</h1>
            <p className="text-gray-600">Gain control of your day, energy, and habits.</p>
          </header>
          {children}
          <footer className="mt-12 text-sm text-gray-500">Built for you ? stay consistent.</footer>
        </div>
      </body>
    </html>
  )
}
