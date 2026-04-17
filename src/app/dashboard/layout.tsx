import Link from 'next/link'
import { Stethoscope, Users, FileText, Pill, Settings, LogOut } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { OfflineIndicator } from '@/components/OfflineIndicator'

const sidebarNavItems = [
  { title: 'Patients', href: '/patients', icon: Users },
  { title: 'Certificats', href: '/certificates', icon: FileText },
  { title: 'Paramètres', href: '/settings', icon: Settings },
]

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <div className="hidden w-64 flex-col border-r bg-gray-50/40 md:flex">
        <div className="flex h-14 items-center border-b px-4">
          <Link href="/dashboard" className="flex items-center gap-2 font-semibold">
            <Stethoscope className="h-5 w-5" />
            <span>DocPoc</span>
          </Link>
        </div>
        <div className="flex-1 overflow-auto py-2">
          <nav className="grid items-start px-2 text-sm font-medium">
            {sidebarNavItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary"
              >
                <item.icon className="h-4 w-4" />
                {item.title}
              </Link>
            ))}
          </nav>
        </div>
        <div className="mt-auto p-4">
          <Button variant="outline" className="w-full justify-start" asChild>
            <Link href="/api/auth/signout">
              <LogOut className="mr-2 h-4 w-4" />
              Déconnexion
            </Link>
          </Button>
        </div>
      </div>
      {/* Main content */}
      <div className="flex-1">
        <header className="flex h-14 items-center gap-4 border-b bg-gray-50/40 px-6">
          <div className="flex-1" />
          <OfflineIndicator />
        </header>
        <main className="p-6">{children}</main>
      </div>
    </div>
  )
}