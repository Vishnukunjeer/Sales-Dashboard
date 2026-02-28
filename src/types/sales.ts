// TypeScript types for the Sales Dashboard

export type ChartType = "bar" | "line" | "pie";

export type YearKey = "2022" | "2023" | "2024";

export type Category = "Furniture" | "Technology" | "Office Supplies";

export interface MonthlySales {
  month: string;
  Furniture: number;
  Technology: number;
  "Office Supplies": number;
  total: number;
}

export interface YearlySalesData {
  year: YearKey;
  monthly: MonthlySales[];
  totalRevenue: number;
  totalUnits: number;
  avgOrderValue: number;
  topCategory: Category;
  growthRate: number; // % vs previous year
}

export interface FilterState {
  selectedYears: YearKey[];
  chartType: ChartType;
  salesThreshold: number;
  selectedCategory: Category | "All";
}
