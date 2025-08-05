export interface SingleSeriesData {
  title: string;
  data: [number, number | null][];
}

export interface MultiSeriesData {
  title: string;
  data: [number, (number | null)[]][];
}

export type ChartData = SingleSeriesData | MultiSeriesData;
