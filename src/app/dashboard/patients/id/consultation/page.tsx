'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import ConsultationEditor from '@/components/consultation/ConsultationEditor';
import { saveLocalAndQueue } from '@/lib/db/idb';
import { generateId } from '@/lib/utils';

export default function NewConsultationPage({ params }: { params: { id: string } }) {
  const router = useRouter();
  const [notes, setNotes] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const consultation = {
      id: generateId(),
      patientId: params.id,
      userId: 'temp-user-id', // Replace with actual auth
      date: new Date().toISOString(),
      notes,
      anamnese: '',
      examenClinique: '',
      diagnostic: '',
      planTherapeutique: '',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    await saveLocalAndQueue('consultation', consultation, 'CREATE');
    router.push(`/patients/${params.id}`);
  };

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <h1 className="text-3xl font-bold">Nouvelle consultation</h1>
      <form onSubmit={handleSubmit}>
        <Card>
          <CardHeader>
            <CardTitle>Notes de consultation</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <ConsultationEditor onChange={setNotes} />
            <div className="flex justify-end gap-2">
              <Button type="button" variant="outline" onClick={() => router.back()}>
                Annuler
              </Button>
              <Button type="submit" disabled={loading}>
                {loading ? 'Enregistrement...' : 'Enregistrer'}
              </Button>
            </div>
          </CardContent>
        </Card>
      </form>
    </div>
  );
}