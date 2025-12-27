
export interface StrategyData {
  label: string;
  value: number;
}

export interface BudgetItem {
  name: string;
  amount: number;
  color: string;
}

export interface Benchmark {
  title: string;
  description: string;
  action: string;
  accent: string;
}

export interface WorkflowStep {
  id: number;
  title: string;
  subtitle: string;
  color: string;
}
