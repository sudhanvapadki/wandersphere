export interface Destination {
  id: string;
  name: string;
  location: string;
  image: string;
  description: string;
  rating: number;
  price: number;
  category: 'Beach' | 'Mountain' | 'City' | 'Cultural' | 'Nature' | 'Luxury' | 'History';
  reviews: number;
  bestTime: string;
  timeline?: ItineraryDay[];
  duration?: number; // in days
}

export interface ItineraryDay {
  day: number;
  title: string;
  activities: Activity[];
}

export interface Activity {
  id: string;
  time: string; // e.g., "09:00 AM"
  title: string;
  description: string;
  duration: string; // e.g., "2 hours"
  location: string;
  type: 'sightseeing' | 'dining' | 'adventure' | 'cultural' | 'relaxation' | 'shopping';
  cost?: number;
}

export interface CustomItinerary {
  id: string;
  destinationId: string;
  destinationName: string;
  destinationLocation: string;
  destinationImage: string;
  duration: number;
  days: ItineraryDay[];
  totalCost: number;
  travelers: number;
  specialRequests?: string;
  createdAt: Date;
}

export interface RazorpayOrder {
  id: string;
  itineraryId: string;
  amount: number;
  currency: string;
  status: 'pending' | 'success' | 'failed';
  razorpayOrderId?: string;
  razorpayPaymentId?: string;
  createdAt: Date;
  completedAt?: Date;
}

export interface User {
  uid: string;
  name: string;
  username: string;
  email: string;
  wishlist: string[];
  visitedPlaces: string[];
  createdAt?: Date;
}

export interface Booking {
  id: string;
  userId: string;
  destinationId: string;
  destinationName: string;
  destinationLocation: string;
  destinationImage: string;
  date: string;
  guests: number;
  totalPrice: number;
  status: 'upcoming' | 'completed' | 'cancelled';
  bookedAt: any;
  paymentId?: string; // Link to Razorpay payment
}

export interface Itinerary {
  id: string;
  userId: string;
  title: string;
  content: string;
  createdAt: any;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}

export enum ViewState {
  HOME = 'HOME',
  EXPLORE = 'EXPLORE',
  DETAILS = 'DETAILS',
  ITINERARY = 'ITINERARY',
  PAYMENT = 'PAYMENT',
  CHATBOT = 'CHATBOT',
  LOGIN = 'LOGIN',
  REGISTER = 'REGISTER',
  DASHBOARD = 'DASHBOARD'
}