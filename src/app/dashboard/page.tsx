'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { PDFDownloadLink } from '@react-pdf/renderer';
import { MedicalCertificatePDF } from '@/components/pdf/MedicalCertificatePDF';
// Import other certificate PDFs similarly

const certificateTypes = [
  { value: 'MEDICAL_CERTIFICATE', label: 'Certificat médical' },
  { value: 'SICK_LEAVE', label: 'Arrêt de travail' },
  { value: 'GOOD_HEALTH_CERTIFICATE', label: 'Certificat de bonne santé' },
  // ... add all 8
];

export default function CertificatesPage() {
  const router = useRouter();
  const [selectedPatient, setSelectedPatient] = useState('');
  const [selectedType, setSelectedType] = useState('');
  const [contentData, setContentData] = useState({});

  // In real app, fetch patients list
  const patients = []; // Placeholder

  const handleGenerate = () => {
    // Save certificate to local DB and show PDF download
  };

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <h1 className="text-3xl font-bold">Générer un certificat</h1>
      <Card>
        <CardHeader>
          <CardTitle>Sélectionnez le patient et le type de certificat</CardTitle>
          <CardDescription>Le certificat sera pré-rempli avec les données du patient.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label>Patient</Label>
            <Select onValueChange={setSelectedPatient}>
              <SelectTrigger>
                <SelectValue placeholder="Sélectionner un patient" />
              </SelectTrigger>
              <SelectContent>
                {patients.map((p: any) => (
                  <SelectItem key={p.id} value={p.id}>{p.firstName} {p.lastName}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label>Type de certificat</Label>
            <Select onValueChange={setSelectedType}>
              <SelectTrigger>
                <SelectValue placeholder="Choisir le type" />
              </SelectTrigger>
              <SelectContent>
                {certificateTypes.map(type => (
                  <SelectItem key={type.value} value={type.value}>{type.label}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          {/* Additional fields based on certificate type could be added */}
          <Button onClick={handleGenerate} disabled={!selectedPatient || !selectedType}>
            Générer le certificat
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}