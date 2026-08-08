export const formatNumber = (n: number): string =>
  Math.round(n).toLocaleString('ru-RU').replace(/,/g, ' ');

export const formatCurrency = (n: number): string =>
  `${formatNumber(n)} so'm`;

export const formatWeight = (kg: number): string => {
  if (kg >= 1000) {
    return `${(kg / 1000).toLocaleString('ru-RU', { maximumFractionDigits: 2 })} tonna`;
  }
  return `${kg.toLocaleString('ru-RU', { maximumFractionDigits: 2 })} kg`;
};

export const formatQty = (n: number): string =>
  n.toLocaleString('ru-RU', { maximumFractionDigits: 2 }).replace(/,/g, ' ');
