// src/components/pdf/PrescriptionPDF.tsx
import React from 'react';
import { Page, Text, View, Document, StyleSheet, Font } from '@react-pdf/renderer';

// Register a font for better aesthetics (optional)
Font.register({
  family: 'Inter',
  src: 'https://fonts.gstatic.com/s/inter/v13/UcC73FwrK3iLTeHuS_fvQtMwCp50KnMa1ZL7W0Q5nw.woff2'
});

const styles = StyleSheet.create({
  page: { padding: 40, fontFamily: 'Inter', fontSize: 11 },
  header: { marginBottom: 30, borderBottom: '1px solid #333', paddingBottom: 15 },
  clinicName: { fontSize: 18, fontWeight: 'bold' },
  doctorName: { fontSize: 14, marginTop: 5 },
  title: { fontSize: 16, fontWeight: 'bold', textAlign: 'center', marginVertical: 20 },
  patientInfo: { marginBottom: 30, border: '1px solid #ccc', padding: 15 },
  prescriptionItem: { marginBottom: 15 },
  drugName: { fontWeight: 'bold', fontSize: 12 },
  signature: { marginTop: 50, flexDirection: 'row', justifyContent: 'space-between' },
  footer: { marginTop: 30, fontSize: 9, color: '#666', textAlign: 'center' },
});

export const PrescriptionPDF = ({ prescription, patient, doctor }) => (
  <Document>
    <Page size="A4" style={styles.page}>
      {/* Letterhead */}
      <View style={styles.header}>
        <Text style={styles.clinicName}>{doctor.clinicName || 'DocPoc Medical'}</Text>
        <Text>{doctor.name}</Text>
        <Text>{doctor.address || 'Casablanca, Morocco'}</Text>
        <Text>Tel: {doctor.phone || 'N/A'}</Text>
      </View>

      <Text style={styles.title}>ORDONNANCE MÉDICALE</Text>

      {/* Patient & Prescription Details */}
      <View style={styles.patientInfo}>
        <Text>Patient: {patient.firstName} {patient.lastName}</Text>
        <Text>Date de naissance: {patient.dateOfBirth || 'N/A'}</Text>
        <Text>Date: {new Date(prescription.date).toLocaleDateString('fr-FR')}</Text>
      </View>

      {/* Prescription Items */}
      <View>
        {prescription.items.map((item, index) => (
          <View key={index} style={styles.prescriptionItem}>
            <Text style={styles.drugName}>{item.drugName}</Text>
            <Text>Posologie: {item.dosage}</Text>
            <Text>Durée: {item.duration}</Text>
            {item.instructions && <Text>Instructions: {item.instructions}</Text>}
          </View>
        ))}
      </View>

      {/* Signature Block */}
      <View style={styles.signature}>
        <Text>Signature du Médecin:</Text>
        <Text>_________________________</Text>
      </View>

      <Text style={styles.footer}>
        Ordonnance générée électroniquement par DocPoc. Valide sans signature manuscrite.
      </Text>
    </Page>
  </Document>
);