import { CATEGORIES, Card, Transaction } from './models';

export const CARDS: Card[] = [
  {
    id: '1',
    title: 'Дебетовая',
    number: '5168745100001234',
    balance: 48250.5,
    currency: 'UAH',
    frozen: false,
    expires: '09/29',
  },
  {
    id: '2',
    title: 'Накопительная',
    number: '5168745100005678',
    balance: 120000,
    currency: 'UAH',
    frozen: false,
    expires: '03/28',
  },
  {
    id: '3',
    title: 'Валютная',
    number: '4149490000009012',
    balance: 1350.75,
    currency: 'USD',
    frozen: true,
    expires: '12/27',
  },
];

const SPENDING = CATEGORIES.filter((c) => c !== 'Доход');

// 3000 операций, чтобы в уроке 9 было что виртуализировать
export const TRANSACTIONS: Transaction[] = Array.from({ length: 3000 }, (_, i) => {
  const income = i % 20 === 0;
  const category = income ? 'Доход' : SPENDING[i % SPENDING.length];
  return {
    id: i + 1,
    date: new Date(2026, 11, 3 - Math.floor(i / 5)).toISOString(),
    description: income ? `Зарплата, выплата №${i / 20 + 1}` : `${category}: покупка №${i + 1}`,
    amount: income ? 15000 : -(((i * 37) % 900) + 50),
    category,
  };
});
