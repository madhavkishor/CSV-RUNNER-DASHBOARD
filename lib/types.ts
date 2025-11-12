export interface RunData {
  date: string;
  person: string;
  miles: number;
}

export interface Metrics {
  average: number;
  min: number;
  max: number;
  total: number;
  count: number;
}

export interface ProcessedData {
  allData: RunData[];
  metrics: {
    overall: Metrics;
    byPerson: Record<string, Metrics>;
  };
  persons: string[];
}

export interface ValidationError {
  row?: number;
  message: string;
  field?: string;
}
