'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Plus, Trash } from 'lucide-react';
import { PDFDownloadLink } from '@react-pdf/renderer';
import { PrescriptionPDF } from '@/components/pdf/PrescriptionPDF';
import { saveLocalAndQueue } from '@/lib/db/idb';
import { generateId } from '@/lib/utils';
import { PrescriptionItem } from '@/types';

export default function NewPrescriptionPage({ params }: { params: { id: string } }) {
  const router = useRouter();
  const [items, setItems] = useState<PrescriptionItem[]>([
    { drugName: '', dosage: '', duration: '', instructions: '' }
  ]);
  const [loading, setLoading] = useState(false);
  const [prescriptionId] = useState(generateId());

  const addItem = () => {
    setItems([...items, { drugName: '', dosage: '', duration: '', instructions: '' }]);
  };

  const removeItem = (index: number) => {
    setItems(items.filter((_, i) => i !== index));
  };

  const updateItem = (index: number, field: keyof PrescriptionItem, value: string) => {
    const newItems = [...items];
    newItems[index][field] = value;
    setItems(newItems);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const prescription = {
      id: prescriptionId,
      patientId: params.id,
      userId: 'temp-user-id',
      date: new Date().toISOString(),
      items: items.filter(item => item.drugName.trim() !== ''),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    await saveLocalAndQueue('prescription', prescription, 'CREATE');
    router.push(`/patients/${params.id}`);
  };

  // Mock patient and doctor data for PDF preview
  const mockPatient = { firstName: 'Patient', lastName: 'Nom', dateOfBirth: new Date() };
  const mockDoctor = { name: 'Dr. Example', clinicName: 'Clinique DocPoc', address: 'Casablanca' };

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Nouvelle ordonnance</h1>
        <PDFDownloadLink
          document={<PrescriptionPDF prescription={{ items, date: new Date() }} patient={mockPatient} doctor={mockDoctor} />}
          fileName="ordonnance_preview.pdf"
        >
          <Button variant="outline">Aperçu PDF</Button>
        </PDFDownloadLink>
      </div>
      <form onSubmit={handleSubmit}>
        <Card>
          <CardHeader>
            <CardTitle>Médicaments prescrits</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {items.map((item, index) => (
              <div key={index} className="grid gap-4 rounded-lg border p-4 md:grid-cols-4">
                <div className="space-y-2">
                  <Label>Médicament</Label>
                  <Input
                    value={item.drugName}
                    onChange={(e) => updateItem(index, 'drugName', e.target.value)}
                    placeholder="ex: Paracétamol"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label>Posologie</Label>
                  <Input
                    value={item.dosage}
                    onChange={(e) => updateItem(index, 'dosage', e.target.value)}
                    placeholder="ex: 500mg"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label>Durée</Label>
                  <Input
                    value={item.duration}
                    onChange={(e) => updateItem(index, 'duration', e.target.value)}
                    placeholder="ex: 5 jours"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label>Instructions</Label>
                  <Input
                    value={item.instructions}
                    onChange={(e) => updateItem(index, 'instructions', e.target.value)}
                    placeholder="ex: 1 comprimé 3x/jour"
                  />
                </div>
                <div className="flex items-end justify-end md:col-span-4">
                  <Button type="button" variant="ghost" size="icon" onClick={() => removeItem(index)}>
                    <Trash className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
            <Button type="button" variant="outline" onClick={addItem}>
              <Plus className="mr-2 h-4 w-4" />
              Ajouter un médicament
            </Button>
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