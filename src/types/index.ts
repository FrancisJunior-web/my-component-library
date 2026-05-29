export type ConformiteValue = "conforme" | "non-conforme" | "SO";

export interface Pv {
  id: string;
  step1?: {
    agenceId?: string;
    etablissementId?: string;
    dateInspection?: string;
    chantier?: string;
  };
}
