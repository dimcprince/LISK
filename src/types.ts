export type CurrencyCode = 'NGN' | 'USD' | 'GBP' | 'EUR';

export type GarmentCategory = 'Suits' | 'Tuxedo' | 'Traditional';

export interface Garment {
  id: string;
  name: string;
  category: GarmentCategory;
  description: string;
  basePrice: number;
  pieces: string[];
}

export type OptionKey = 'fabric' | 'colour' | 'lapel' | 'pockets' | 'vents' | 'buttons' | 'lining';

export interface OptionItem {
  id: string;
  name: string;
  swatch?: string;
  priceDelta: number;
}

export interface OptionGroup {
  key: OptionKey;
  label: string;
  options: OptionItem[];
}

export interface DesignDraft {
  garmentId: string;
  selections: Record<OptionKey, string>;
  monogram: string;
  notes: string;
  referencePhotoName: string;
  savedAt: number;
}

export type MeasurementKey =
  | 'chest'
  | 'waist'
  | 'shoulders'
  | 'sleeve'
  | 'neck'
  | 'trouserLength'
  | 'inseam';

export type MeasurementUnit = 'cm' | 'in';
export type FitPreference = 'Slim' | 'Classic' | 'Relaxed';

export interface MeasurementProfile {
  unit: MeasurementUnit;
  values: Record<MeasurementKey, number>;
  fitPreference: FitPreference;
  occasionDate: string;
  deliveryCountry: string;
  deliveryAddress: string;
  quantity: number;
  flaggedForReview: boolean;
}

export type PaymentPlan = 'full' | 'deposit';

export interface OrderTotals {
  unitPrice: number;
  subtotal: number;
  amountPaid: number;
  balance: number;
}

export interface Order {
  id: string;
  receiptNo: string;
  createdAt: number;
  garmentId: string;
  garmentName: string;
  design: DesignDraft;
  measurements: MeasurementProfile;
  currency: CurrencyCode;
  paymentPlan: PaymentPlan;
  totals: OrderTotals;
  stage: number;
  fitStatus: 'none' | 'confirmed' | 'adjustment_requested';
}
