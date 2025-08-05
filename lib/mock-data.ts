// Mock data for demonstration - replace with actual database calls
export interface Wine {
  id: string;
  name: string;
  wineType: string;
  country: string;
  region?: string;
  year?: number;
  price: number;
  originalPrice?: number;
  rating?: number;
  reviews: number;
  description?: string;
  images: string[];
  inStock: boolean;
  featured: boolean;
  alcohol?: number;
  volume?: number;
  winery?: string;
  servingTemp?: string;
  grapes: string[];
  pairings: string[];
}

export interface WineType {
  id: number;
  name: string;
}

export interface Country {
  id: number;
  name: string;
}

export interface Grape {
  id: number;
  name: string;
}

export interface Pairing {
  id: number;
  name: string;
}

export interface Customer {
  id: string;
  email: string;
  name: string;
  isAdmin: boolean;
  createdAt: string;
}

export interface Order {
  id: number;
  orderCode: string;
  customerId: string;
  customerName: string;
  email: string;
  phone: string;
  orderDate: string;
  totalAmount: number;
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  shippingAddress: string;
  paymentMethod: 'cod' | 'bank' | 'card';
  notes?: string;
  items: OrderItem[];
}

export interface OrderItem {
  id: number;
  wineId: string;
  wineName: string;
  quantity: number;
  unitPrice: number;
}

export interface ContactMessage {
  id: number;
  name: string;
  email: string;
  subject: string;
  message: string;
  createdAt: string;
}

export interface NewsletterSubscriber {
  id: number;
  email: string;
  subscribedAt: string;
}

// Mock data
export const mockWines: Wine[] = [
  {
    id: "chateau-margaux-2018",
    name: "Château Margaux 2018",
    wineType: "Red Wine",
    country: "France",
    region: "Bordeaux",
    year: 2018,
    price: 850.00,
    originalPrice: 950.00,
    rating: 4.8,
    reviews: 156,
    description: "A legendary wine from one of Bordeaux's first growths",
    images: [
      "https://images.pexels.com/photos/8470287/pexels-photo-8470287.jpeg"
    ],
    inStock: true,
    featured: true,
    alcohol: 13.5,
    volume: 750,
    winery: "Château Margaux",
    servingTemp: "16-18°C",
    grapes: ["Cabernet Sauvignon", "Merlot"],
    pairings: ["Red Meat", "Cheese"]
  },
  {
    id: "dom-perignon-2012",
    name: "Dom Pérignon 2012",
    wineType: "Champagne",
    country: "France",
    region: "Champagne",
    year: 2012,
    price: 220.00,
    rating: 4.6,
    reviews: 89,
    description: "Prestigious champagne with exceptional elegance",
    images: [
      "https://images.pexels.com/photos/5946956/pexels-photo-5946956.jpeg"
    ],
    inStock: true,
    featured: false,
    alcohol: 12.5,
    volume: 750,
    winery: "Dom Pérignon",
    servingTemp: "6-8°C",
    grapes: ["Chardonnay", "Pinot Noir"],
    pairings: ["Seafood", "Aperitif"]
  }
];

export const mockWineTypes: WineType[] = [
  { id: 1, name: "Red Wine" },
  { id: 2, name: "White Wine" },
  { id: 3, name: "Rosé Wine" },
  { id: 4, name: "Champagne" },
  { id: 5, name: "Sparkling Wine" }
];

export const mockCountries: Country[] = [
  { id: 1, name: "France" },
  { id: 2, name: "Italy" },
  { id: 3, name: "Spain" },
  { id: 4, name: "United States" },
  { id: 5, name: "Australia" }
];

export const mockGrapes: Grape[] = [
  { id: 1, name: "Cabernet Sauvignon" },
  { id: 2, name: "Merlot" },
  { id: 3, name: "Chardonnay" },
  { id: 4, name: "Pinot Noir" },
  { id: 5, name: "Sauvignon Blanc" }
];

export const mockPairings: Pairing[] = [
  { id: 1, name: "Red Meat" },
  { id: 2, name: "Seafood" },
  { id: 3, name: "Cheese" },
  { id: 4, name: "Poultry" },
  { id: 5, name: "Aperitif" }
];

export const mockCustomers: Customer[] = [
  {
    id: "admin-001",
    email: "admin@wineshop.com",
    name: "Admin User",
    isAdmin: true,
    createdAt: "2024-01-15T10:30:00Z"
  },
  {
    id: "customer-001",
    email: "john.doe@email.com",
    name: "John Doe",
    isAdmin: false,
    createdAt: "2024-02-01T14:20:00Z"
  }
];

export const mockOrders: Order[] = [
  {
    id: 1,
    orderCode: "WS-2024-001",
    customerId: "customer-001",
    customerName: "John Doe",
    email: "john.doe@email.com",
    phone: "+1-555-0123",
    orderDate: "2024-01-20T15:30:00Z",
    totalAmount: 1070.00,
    status: "shipped",
    shippingAddress: "123 Main St, New York, NY 10001",
    paymentMethod: "card",
    notes: "Please handle with care",
    items: [
      {
        id: 1,
        wineId: "chateau-margaux-2018",
        wineName: "Château Margaux 2018",
        quantity: 1,
        unitPrice: 850.00
      },
      {
        id: 2,
        wineId: "dom-perignon-2012",
        wineName: "Dom Pérignon 2012",
        quantity: 1,
        unitPrice: 220.00
      }
    ]
  }
];

export const mockContactMessages: ContactMessage[] = [
  {
    id: 1,
    name: "Sarah Wilson",
    email: "sarah@email.com",
    subject: "Wine Recommendation",
    message: "Could you recommend a good red wine for a dinner party?",
    createdAt: "2024-01-18T11:45:00Z"
  }
];

export const mockNewsletterSubscribers: NewsletterSubscriber[] = [
  {
    id: 1,
    email: "subscriber@email.com",
    subscribedAt: "2024-01-10T09:15:00Z"
  }
];