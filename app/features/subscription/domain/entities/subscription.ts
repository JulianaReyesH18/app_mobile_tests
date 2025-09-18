export enum SubscriptionStatus {
  active = 'active',
  pending_cancellation = 'pending_cancellation',
}

export enum SubscriptionFrequency {
  daily = 'daily',
  weekly = 'weekly',
  monthly = 'monthly',
  trimestral = 'trimestral',
  semestral = 'semestral',
  yearly = 'yearly',
  one_time = 'one_time',
}

export enum PlanName {
  EXISTIR = 'Plan Existir',
  ESENCIAL = 'Plan Esencial',
  AVANZADO = 'Plan Avanzado',
  TURBO = 'Plan Turbo',
}

export interface SubscriptionEntity {
  plan_name: PlanName;
  price: number;
  status: SubscriptionStatus;
  subscription_frequency: SubscriptionFrequency;
  support_number: string;
  services: SubscriptionContainer;
}

export interface SubscriptionContainer {
  services: SubscriptionService[];
  add_ons: SubscriptionService[];
  support: SubscriptionService[];
}

export interface BuyButton {
  text: string;
  hyperlink: string;
}

export interface SubscriptionService {
  name: string;
  slug: string;
  status: string;
  products: ServiceProduct[];
  links?: Link[];
  description?: string;
  buy_button?: BuyButton;
}

export interface ServiceProduct {
  name: string;
  active: boolean;
  progress?: Progress;
  hyperlinks?: Hyperlink[];
}

export interface Link {
  social_type: string;
  text: string;
  hyperlink: string;
}

export interface Hyperlink {
  key: number;
  text: string;
  value: string;
}

export interface Progress {
  total?: number;
  unit?: string;
}
