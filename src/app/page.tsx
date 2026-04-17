import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Stethoscope, FileText, Pill, ShieldCheck, WifiOff, History } from 'lucide-react'

export default function LandingPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-14 items-center">
          <div className="mr-4 flex">
            <Link href="/" className="mr-6 flex items-center space-x-2">
              <Stethoscope className="h-6 w-6" />
              <span className="font-bold">DocPoc</span>
            </Link>
          </div>
          <div className="flex flex-1 items-center justify-end space-x-2">
            <nav className="flex items-center">
              <Link href="/dashboard">
                <Button variant="ghost">Connexion</Button>
              </Link>
              <Link href="/dashboard">
                <Button>Essai gratuit</Button>
              </Link>
            </nav>
          </div>
        </div>
      </header>
      <main className="flex-1">
        <section className="space-y-6 pb-8 pt-6 md:pb-12 md:pt-10 lg:py-32">
          <div className="container flex max-w-[64rem] flex-col items-center gap-4 text-center">
            <h1 className="font-heading text-3xl sm:text-5xl md:text-6xl lg:text-7xl">
              Gérez votre cabinet médical sans stress
            </h1>
            <p className="max-w-[42rem] leading-normal text-muted-foreground sm:text-xl sm:leading-8">
              DocPoc est conçu pour les médecins marocains. Dossiers patients, ordonnances, certificats, et tout fonctionne même sans Internet.
            </p>
            <div className="space-x-4">
              <Link href="/dashboard">
                <Button size="lg">Commencer maintenant</Button>
              </Link>
              <Link href="#features">
                <Button variant="outline" size="lg">Découvrir</Button>
              </Link>
            </div>
          </div>
        </section>
        <section id="features" className="container space-y-6 bg-slate-50 py-8 dark:bg-transparent md:py-12 lg:py-24">
          <div className="mx-auto grid justify-center gap-4 sm:grid-cols-2 md:max-w-[64rem] md:grid-cols-3">
            <Card>
              <CardHeader>
                <FileText className="h-8 w-8 text-primary" />
                <CardTitle>Dossier patient complet</CardTitle>
                <CardDescription>
                  Antécédents, allergies, traitements en cours. Tout au même endroit.
                </CardDescription>
              </CardHeader>
            </Card>
            <Card>
              <CardHeader>
                <Pill className="h-8 w-8 text-primary" />
                <CardTitle>Ordonnances en un clic</CardTitle>
                <CardDescription>
                  Générez des ordonnances PDF professionnelles en quelques secondes.
                </CardDescription>
              </CardHeader>
            </Card>
            <Card>
              <CardHeader>
                <ShieldCheck className="h-8 w-8 text-primary" />
                <CardTitle>Certificats médicaux</CardTitle>
                <CardDescription>
                  8 modèles pré-remplis : arrêt de travail, bonne santé, etc.
                </CardDescription>
              </CardHeader>
            </Card>
            <Card>
              <CardHeader>
                <History className="h-8 w-8 text-primary" />
                <CardTitle>Historique chronologique</CardTitle>
                <CardDescription>
                  Visualisez tout le parcours patient en 3 secondes.
                </CardDescription>
              </CardHeader>
            </Card>
            <Card>
              <CardHeader>
                <WifiOff className="h-8 w-8 text-primary" />
                <CardTitle>Fonctionne hors ligne</CardTitle>
                <CardDescription>
                  Aucune connexion ? L'app continue de fonctionner et synchronise plus tard.
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </section>
      </main>
      <footer className="border-t py-6 md:py-0">
        <div className="container flex flex-col items-center justify-between gap-4 md:h-24 md:flex-row">
          <p className="text-center text-sm leading-loose text-muted-foreground md:text-left">
            © 2024 DocPoc. Tous droits réservés.
          </p>
        </div>
      </footer>
    </div>
  )
}