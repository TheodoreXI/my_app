import { prisma } from '@/lib/db/prisma';
import { notFound } from 'next/navigation';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { PatientTimeline } from '@/components/timeline/PatientTimeline';
import { formatDate } from '@/lib/utils';
import Link from 'next/link';
import { FileText, Pill } from 'lucide-react';

interface PatientDetailPageProps {
  params: { id: string };
}

export default async function PatientDetailPage({ params }: PatientDetailPageProps) {
  const patient = await prisma.patient.findUnique({
    where: { id: params.id },
    include: {
      consultations: { orderBy: { date: 'desc' } },
      prescriptions: { orderBy: { date: 'desc' } },
      certificates: { orderBy: { date: 'desc' } },
    },
  });

  if (!patient) notFound();

  const timelineEvents = [
    ...patient.consultations.map(c => ({
      id: c.id,
      type: 'CONSULTATION',
      date: c.date,
      title: 'Consultation',
      description: c.diagnostic || 'Consultation médicale',
    })),
    ...patient.prescriptions.map(p => ({
      id: p.id,
      type: 'PRESCRIPTION',
      date: p.date,
      title: 'Ordonnance',
      description: `${(p.items as any).length} médicament(s)`,
    })),
    ...patient.certificates.map(c => ({
      id: c.id,
      type: 'CERTIFICATE',
      date: c.date,
      title: 'Certificat',
      description: c.type,
    })),
  ].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">
            {patient.firstName} {patient.lastName}
          </h1>
          <p className="text-muted-foreground">
            Né(e) le {patient.dateOfBirth ? formatDate(patient.dateOfBirth) : 'Non renseigné'}
          </p>
        </div>
        <div className="flex gap-2">
          <Button asChild>
            <Link href={`/patients/${patient.id}/consultation`}>
              <FileText className="mr-2 h-4 w-4" />
              Consultation
            </Link>
          </Button>
          <Button asChild variant="outline">
            <Link href={`/patients/${patient.id}/ordonnance`}>
              <Pill className="mr-2 h-4 w-4" />
              Ordonnance
            </Link>
          </Button>
        </div>
      </div>

      <Tabs defaultValue="dossier" className="space-y-4">
        <TabsList>
          <TabsTrigger value="dossier">Dossier médical</TabsTrigger>
          <TabsTrigger value="timeline">Historique</TabsTrigger>
        </TabsList>
        <TabsContent value="dossier" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Informations personnelles</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <p><span className="font-medium">Téléphone:</span> {patient.phone || '—'}</p>
                <p><span className="font-medium">Email:</span> {patient.email || '—'}</p>
                <p><span className="font-medium">Adresse:</span> {patient.address || '—'}</p>
                <p><span className="font-medium">CIN:</span> {patient.nationalId || '—'}</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Antécédents médicaux</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <p><span className="font-medium">Allergies:</span> {patient.allergies || 'Aucune'}</p>
                <p><span className="font-medium">Antécédents:</span> {patient.antecedents || 'Aucun'}</p>
                <p><span className="font-medium">Maladies chroniques:</span> {patient.chronicConditions || 'Aucune'}</p>
                <p><span className="font-medium">Traitements en cours:</span> {patient.activeMedications || 'Aucun'}</p>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
        <TabsContent value="timeline">
          <Card>
            <CardHeader>
              <CardTitle>Historique des consultations</CardTitle>
            </CardHeader>
            <CardContent>
              <PatientTimeline events={timelineEvents} />
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}