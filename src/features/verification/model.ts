export const documentTypes = {
  STUDENT_CARD: "Carte étudiante", INTERNSHIP_CONTRACT: "Contrat de stage", EMPLOYMENT_PROOF: "Justificatif d’emploi",
};
export const statusLabels = { PENDING: "En attente", APPROVED: "Approuvé", REJECTED: "Refusé" };
export interface Verification {
  id: string;
  documentType: keyof typeof documentTypes | "LEGACY_UNCLASSIFIED";
  status: keyof typeof statusLabels;
  submittedAt: string;
  rejectionReason: string | null;
  downloadable?: boolean;
}
export interface VerificationPage { items: Verification[]; totalPages: number }
