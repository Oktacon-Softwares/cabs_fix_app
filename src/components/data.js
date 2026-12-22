
import {
  MapPin,
  Navigation,
  ArrowLeftRight,
  Plane,
  BriefcaseBusiness,
  Route,
  ShieldCheck,
  CreditCard,
  Headphones,
  MapPinned,
  Car,
  CheckCircle2,
} from "lucide-react";

// SERVICES
export const services = [
  {
    title: "City Rides",
    description: "Affordable and comfortable rides for your everyday city travel.",
    icon: MapPin,
    image: "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=800",
  },
  {
    title: "Outstation Cabs",
    description: "Enjoy stress-free long-distance journeys with professional drivers.",
    icon: Route,
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800",
  },
  {
    title: "Airport Transfers",
    description: "On-time airport pickups and drop-offs, without the hassle.",
    icon: Plane,
    image: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=800",
  },
  {
    title: "One-Way Trips",
    description: "Travel between cities and pay only for your one-way journey.",
    icon: Navigation,
    image: "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?w=800",
  },
  {
    title: "Round Trips",
    description: "Plan your return journey with flexible and convenient packages.",
    icon: ArrowLeftRight,
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=800",
  },
  {
    title: "Corporate Travel",
    description: "Reliable transportation solutions for business professionals.",
    icon: BriefcaseBusiness,
    image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=800",
  },
];

// FLEET
export const fleet = [
  {
    name: "Hatchback",
    model: "Maruti Swift / WagonR",
    passengers: "4 Passengers",
    luggage: "2 Bags",
    price: "₹10/km",
    rating: null,
    reviewCount: null,
    image: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=900",
    tag: "Budget Friendly",
  },
  {
    name: "Sedan",
    model: "Dzire / Etios",
    passengers: "4 Passengers",
    luggage: "3 Bags",
    price: "₹12/km",
    rating: null,
    reviewCount: null,
    image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=900",
    tag: "Most Popular",
  },
  {
    name: "SUV",
    model: "Ertiga / Innova",
    passengers: "6-7 Passengers",
    luggage: "4 Bags",
    price: "₹16/km",
    rating: null,
    reviewCount: null,
    image: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=900",
    tag: "Family Choice",
  },
  {
    name: "Luxury",
    model: "Premium Collection",
    passengers: "4 Passengers",
    luggage: "3 Bags",
    price: "₹25/km",
    rating: null,
    reviewCount: null,
    image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=900",
    tag: "Premium",
  },
];

// FEATURES
export const features = [
  {
    icon: ShieldCheck,
    title: "Verified Drivers",
    description: "Every driver is professionally verified for your peace of mind.",
  },
  {
    icon: CreditCard,
    title: "Transparent Pricing",
    description: "Clear pricing with no hidden charges or unpleasant surprises.",
  },
  {
    icon: Headphones,
    title: "24/7 Support",
    description: "Our support team is available whenever you need assistance.",
  },
  {
    icon: MapPinned,
    title: "Live Tracking",
    description: "Stay updated about your ride with real-time tracking integration.",
  },
  {
    icon: Car,
    title: "Clean Vehicles",
    description: "Comfortable and regularly maintained vehicles for every journey.",
  },
  {
    icon: CheckCircle2,
    title: "Secure Payments",
    description: "Convenient payment options with secure payment integration.",
  },
];

// HOW IT WORKS
export const steps = [
  {
    icon: MapPin,
    title: "Enter Locations",
    text: "Add your pickup and destination.",
  },
  {
    icon: Car,
    title: "Choose Your Cab",
    text: "Select a vehicle that suits your needs.",
  },
  {
    icon: CheckCircle2,
    title: "Confirm Booking",
    text: "Review and confirm your ride.",
  },
  {
    icon: Navigation,
    title: "Enjoy Your Ride",
    text: "Sit back and enjoy your journey.",
  },
];

// CUSTOMER TESTIMONIALS
// DEMO CONTENT: Replace with genuine customer reviews,
// approved profile photos, actual locations and verified ratings.
export const testimonials = [
  {
    id: 1,
    name: "Priya Sharma",
    location: "Nagpur, Maharashtra",
    rating: 5,
    review:
      "The booking experience was smooth and simple. The car was comfortable and the journey was pleasant.",
    image:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300",
  },
  {
    id: 2,
    name: "Rahul Verma",
    location: "Pune, Maharashtra",
    rating: 5,
    review:
      "A convenient way to plan an outstation trip. I really liked the easy booking process and comfortable journey.",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300",
  },
  {
    id: 3,
    name: "Ananya Patel",
    location: "Mumbai, Maharashtra",
    rating: 5,
    review:
      "The airport transfer booking was easy. Everything was clearly presented and simple to understand.",
    image:
      "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=300",
  },
];

// FAQS
export const faqs = [
  {
    q: "How can I book a cab?",
    a: "Enter your pickup location, destination, date and time in the booking form. Select your preferred vehicle and submit your booking request.",
  },
  {
    q: "Can I book an outstation taxi?",
    a: "Yes. You can select the Outstation Cabs service and submit your travel details.",
  },
  {
    q: "Are airport transfers available?",
    a: "Yes. Airport pickup and drop-off requests can be submitted through our booking form.",
  },
  {
    q: "Can I cancel my booking?",
    a: "Cancellation requests can be submitted through customer support. Final cancellation terms should be configured by the business.",
  },
  {
    q: "How is the cab fare calculated?",
    a: "Fares depend on vehicle category, travel distance, trip type, tolls and other applicable charges. Displayed prices are demo placeholders.",
  },
  {
    q: "Are your drivers verified?",
    a: "Driver verification is an intended service feature. Please configure and verify the actual driver onboarding process before launch.",
  },
  {
    q: "Can I schedule a ride in advance?",
    a: "Yes. Use the pickup date and time fields to request a scheduled ride.",
  },
];

// STATISTICS
// Replace demo values with actual business figures before launch.
export const stats = [
  { number: "10,000+", label: "Happy Customers" },
  { number: "500+", label: "Professional Drivers" },
  { number: "50+", label: "Cities Covered" },
  { number: "24/7", label: "Ride Availability" },
];

// ANIMATIONS
export const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};
