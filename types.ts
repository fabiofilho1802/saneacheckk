export interface SanitationRecord {
  city: string;
  year: number;
  investment: number; // fn015
  waterCoverage: number; // in055
  sewageCoverage: number; // in056
  waterExpense: number; // fn023 (Despesa de exploração - Água)
  sewageExpense: number; // fn024 (Despesa de exploração - Esgoto)
}

export interface CitySummary {
  city: string;
  latestYear: number;
  totalInvestment: number;
  totalExpenses: number; // Sum of water + sewage expenses (latest year)
  avgWaterCoverage: number;
  avgSewageCoverage: number;
  currentWaterCoverage: number;
  currentSewageCoverage: number;
  population: number; // IBGE 2022
  investmentPerCapita: number;
  records: SanitationRecord[];
  score: number; // (Water + Sewage) / 2
  rank: number;
}

export type SortOption = 'name' | 'investment' | 'water' | 'sewage' | 'score' | 'expenses';