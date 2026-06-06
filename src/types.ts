export interface SubService {
  id: string;
  name: string;
  price: number;
  duration: string;
  description: string;
}

export interface ServiceCategory {
  id: string;
  name: string;
  tag: string;
  startingPrice: number;
  duration: string;
  subServices: SubService[];
}

export interface ReviewItem {
  id: string;
  rating: number;
  name: string;
  reviewText: string;
  subtitle?: string;
  colSpanDesktop: number; // For asymmetric bento grid layout
  isHighlight?: boolean;
}

export interface PolicyItem {
  id: string;
  icon: string;
  title: string;
  description: string;
}

export interface BookingDetails {
  serviceCategoryId: string;
  subServiceId: string;
  date: string; // YYYY-MM-DD
  time: string; // HH:MM
  fullName: string;
  phone: string;
  email: string;
  notes: string;
  policyAccepted: boolean;
}
