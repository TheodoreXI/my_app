import './globals.css'
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { cn } from '@/lib/utils'
import { Toaster } from '@/components/ui/toaster'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'DocPoc - Gestion de cabinet médical',
  description: 'Application de gestion de dossiers patients pour médecins au Maroc. Ordonnances, certificats, historique patient.',
  keywords: 'médecin, Maroc, dossier patient, ordonnance, certificat médical',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr">
      <body className={cn(inter.className, "min-h-screen bg-background antialiased")}>
        {children}
        <Toaster />
      </body>
    </html>
  )
}