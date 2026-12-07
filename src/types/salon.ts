export interface SalonService {
  id: string;
  name: string;
  category: "Haircut" | "Beard" | "Facial" | "Combo" | "Other";
  price: number;
  durationMins: number;
  isOffer?: boolean;
  offerTag?: string;
}

export interface SalonProfile {
  id?: string;
  ownerId: string;
  shopName: string;
  ownerName: string;
  phone: string;
  areaName: string;
  address: string;
  latitude: number;
  longitude: number;
  openTime: string;
  closeTime: string;
  isOpen: boolean;
  waitMinutes: number;
  totalChairs: number;
  subscriptionTier: "free" | "pro" | "featured";
  isApproved: boolean;
  services: SalonService[];
  createdAt: number;
}

export interface SlotBooking {
  id?: string;
  salonId: string;
  salonName: string;
  customerId: string;
  customerName: string;
  customerPhone: string;
  serviceName: string;
  price: number;
  slotDate: string;
  slotTime: string;
  status: "confirmed" | "completed" | "cancelled";
  reminderSent: boolean;
  createdAt: number;
}
