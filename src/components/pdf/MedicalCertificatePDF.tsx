// src/components/pdf/MedicalCertificatePDF.tsx
import React from 'react';
import { Page, Text, View, Document, StyleSheet } from '@react-pdf/renderer';

const styles = StyleSheet.create({
  page: { padding: 40, fontSize: 12 },
  header: { marginBottom: 30, textAlign: 'center' },
  title: { fontSize: 18, fontWeight: 'bold', marginBottom: 30, textAlign: 'center', textDecoration: 'underline' },
  body: { marginBottom: 20, lineHeight: 1.5 },
  signature: { marginTop: 60, flexDirection: 'row', justifyContent: 'space-between' },
  footer: { marginTop: 40, fontSize: 9, color: 'grey', textAlign: 'center' },
});

export const MedicalCertificatePDF = ({ certificate, patient, doctor }) => (
  <Document>
    <Page size="A4" style={styles.page}>
      <View style={styles.header}>
        <Text>Dr. {doctor.name}</Text>
        <Text>{doctor.clinicName}</Text>
        <Text>{doctor.address}</Text>
      </View>

      <Text style={styles.title}>CERTIFICAT MÉDICAL</Text>

      <View style={styles.body}>
        <Text>
          Je soussigné, Dr. {doctor.name}, certifie avoir examiné ce jour,
        </Text>
        <Text style={{ marginVertical: 10 }}>
          M./Mme {patient.firstName} {patient.lastName}
          {patient.dateOfBirth && `, né(e) le ${new Date(patient.dateOfBirth).toLocaleDateString('fr-FR')}`}.
        </Text>
        <Text>
          {certificate.contentData?.findings || 'Son état de santé ne présente aucune contre-indication.'}
        </Text>
      </View>

      <View style={styles.signature}>
        <Text>Fait à {doctor.city || 'Casablanca'}, le {new Date(certificate.date).toLocaleDateString('fr-FR')}</Text>
        <Text>Dr. {doctor.name}</Text>
      </View>

      <Text style={styles.footer}>
        Document généré par DocPoc. Valide sans signature manuscrite.
      </Text>
    </Page>
  </Document>
);