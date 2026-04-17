import { Patient, Consultation, Prescription, Certificate, User } from '@prisma/client';

export type { Patient, Consultation, Prescription, Certificate, User };

export type CertificateType = 
  | 'MEDICAL_CERTIFICATE'
  | 'SICK_LEAVE'
  | 'GOOD_HEALTH_CERTIFICATE'
  | 'FITNESS_CERTIFICATE'
  | 'VACCINATION_CERTIFICATE'
  | 'PRESCRIPTION_CERTIFICATE'
  | 'SPECIALIST_REFERRAL'
  | 'LAB_TEST_REQUISITION';

export interface PrescriptionItem {
  drugName: string;
  dosage: string;
  duration: string;
  instructions?: string;
}