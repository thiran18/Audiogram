
export type Frequency = 250 | 500 | 1000 | 2000 | 4000 | 8000;
export type Ear = 'left' | 'right';
export type Masking = 'unmasked' | 'masked';

export interface TestResult {
  frequency: Frequency;
  decibel: number;
  ear: Ear;
  masking: Masking;
}

export type AgeGroup = 'child' | 'adult' ;
export interface AudiogramData {
  id: string;
  date: string;
  patientName: string;
  results: TestResult[];
  analysis?: string;
}

export type ViewState = 'auth' | 'dashboard' | 'test' | 'results';

export interface User {
  email: string;
  name: string;
}
