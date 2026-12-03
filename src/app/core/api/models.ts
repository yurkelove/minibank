export const CATEGORIES = ['Еда', 'Транспорт', 'Подписки', 'Одежда', 'Здоровье', 'Доход'] as const;

export interface Card {
  id: string;
  title: string;
  number: string;
  balance: number;
  currency: 'UAH' | 'USD';
  frozen: boolean;
  expires: string;
}

export interface Transaction {
  id: number;
  date: string;
  description: string;
  amount: number; // минус — расход, плюс — доход
  category: string;
}

export interface SpendingItem {
  category: string;
  amount: number;
}

export interface Summary {
  totalBalance: number;
  income: number;
  expenses: number;
  spending: SpendingItem[];
}

export interface TransferRequest {
  fromCardId: string;
  toCard: string;
  amount: number;
  comment: string;
}

export interface TransferResult {
  id: number;
  status: 'done';
}
