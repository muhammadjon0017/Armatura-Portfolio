export interface Product {
  id: string;
  diameter: number; // mm
  weightPerMeter: number; // kg/m
  priceKg: number; // so'm per kg
  available: boolean;
}

// These are placeholder values managed from the admin dashboard.
export const PRODUCTS: Product[] = [
  { id: 'p8', diameter: 8, weightPerMeter: 0.395, priceKg: 6200, available: true },
  { id: 'p10', diameter: 10, weightPerMeter: 0.617, priceKg: 6100, available: true },
  { id: 'p12', diameter: 12, weightPerMeter: 0.888, priceKg: 5900, available: true },
  { id: 'p14', diameter: 14, weightPerMeter: 1.21, priceKg: 5800, available: true },
  { id: 'p16', diameter: 16, weightPerMeter: 1.58, priceKg: 5800, available: true },
  { id: 'p18', diameter: 18, weightPerMeter: 2.0, priceKg: 5750, available: false },
  { id: 'p20', diameter: 20, weightPerMeter: 2.47, priceKg: 5750, available: true },
];

export const weightPerMeter = (diameter: number): number => {
  const p = PRODUCTS.find((p) => p.diameter === diameter);
  return p ? p.weightPerMeter : 0;
};

export const pricePerKg = (diameter: number): number => {
  const p = PRODUCTS.find((p) => p.diameter === diameter);
  return p ? p.priceKg : 0;
};

export const pricePerTonne = (diameter: number): number =>
  pricePerKg(diameter) * 1000;

export const pricePerMeter = (diameter: number): number =>
  pricePerKg(diameter) * weightPerMeter(diameter);

export const pricePerPiece = (diameter: number, length = 6): number =>
  pricePerKg(diameter) * weightPerMeter(diameter) * length;
