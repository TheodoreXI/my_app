import { prisma } from '@/lib/db/prisma';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Plus, Search } from 'lucide-react';
import { PatientList } from '@/components/patients/PatientList';

export default async function PatientsPage() {
  // Temporary: use a fixed user ID or get from auth
  const userId = 'cl1234567890'; // Replace with actual auth

  const patients = await prisma.patient.findMany({
    where: { userId },
    orderBy: { lastName: 'asc' },
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Patients</h1>
        <Button asChild>
          <Link href="/patients/new">
            <Plus className="mr-2 h-4 w-4" />
            Nouveau patient
          </Link>
        </Button>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Rechercher un patient</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="relative">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input placeholder="Nom, prénom, CIN..." className="pl-9" />
          </div>
        </CardContent>
      </Card>
      <PatientList patients={patients} />
    </div>
  )
}