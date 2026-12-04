import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

interface Producer {
  id: string;
  name: string;
  businessName: string;
  phone: string;
  whatsapp: string;
  email: string;
  region: string;
  district: string;
  community: string;
  gpsAddress: string;
  avatar: string;
  farmPhoto: string;
  verified: boolean;
  rating: number;
  reviewsCount: number;
  paymentDetails: {
    provider: 'MTN Mobile Money' | 'Telecel Cash' | 'AT Money' | 'Bank Transfer';
    accountNumber: string;
    accountName: string;
  };
  createdAt: string;
}

interface Product {
  id: string;
  producerId: string;
  producerName: string;
  producerPhone: string;
  producerWhatsapp: string;
  name: string;
  category: string;
  description: string;
  pricePerUnit: number; // in GHS (GH₵)
  unit: 'kg' | 'bags' | 'crates' | 'baskets' | 'tonnes' | 'pieces';
  availableQuantity: number;
  minOrderQuantity: number;
  region: string;
  district: string;
  harvestDate: string;
  bulkDiscountPercent: number;
  bulkMinQuantity: number;
  deliveryOptions: ('Pickup' | 'Local Delivery' | 'Intercity Transport')[];
  images: string[];
  featured: boolean;
  status: 'Active' | 'Pending Approval' | 'Suspended';
  createdAt: string;
}

interface Negotiation {
  id: string;
  productId: string;
  productName: string;
  productImage: string;
  buyerId: string;
  buyerName: string;
  buyerPhone: string;
  producerId: string;
  producerName: string;
  originalPrice: number;
  quantity: number;
  unit: string;
  history: {
    sender: 'buyer' | 'producer';
    price: number;
    message: string;
    timestamp: string;
  }[];
  currentOfferPrice: number;
  status: 'Pending' | 'Counter-offered' | 'Accepted' | 'Rejected';
  createdAt: string;
}

interface OrderItem {
  productId: string;
  productName: string;
  productImage: string;
  price: number;
  quantity: number;
  unit: string;
  producerId: string;
  producerName: string;
}

interface Order {
  id: string;
  buyerName: string;
  buyerPhone: string;
  buyerEmail: string;
  deliveryAddress: string;
  region: string;
  district: string;
  items: OrderItem[];
  subtotal: number;
  deliveryFee: number;
  commissionRate: number; // e.g. 0.05 (5%)
  platformCommission: number;
  producerPayout: number;
  totalAmount: number;
  paymentMethod: 'MTN Mobile Money' | 'Telecel Cash' | 'AT Money' | 'Visa' | 'Mastercard' | 'Bank Transfer';
  paymentReference: string;
  paymentStatus: 'Pending' | 'Paid' | 'Failed';
  orderStatus: 
    | 'Pending Payment'
    | 'Payment Confirmed'
    | 'Accepted by Producer'
    | 'Processing'
    | 'Ready for Pickup'
    | 'Dispatched'
    | 'In Transit'
    | 'Delivered'
    | 'Cancelled'
    | 'Refunded';
  deliveryPartner: string;
  createdAt: string;
}

interface Review {
  id: string;
  productId?: string;
  productName?: string;
  producerId: string;
  buyerName: string;
  rating: number; // 1-5
  productQuality: number;
  producerReliability: number;
  communication: number;
  deliveryExperience: number;
  comment: string;
  verifiedPurchase: boolean;
  createdAt: string;
}

interface DeliveryPartner {
  id: string;
  name: string;
  type: 'Courier' | 'Independent Rider' | 'Bulk Truck Operator' | 'Ghana Post / Logistics';
  phone: string;
  regionsCovered: string[];
  activeOrdersCount: number;
  rating: number;
}

// Initial mock data
let producers: Producer[] = [
  {
    id: 'prod-1',
    name: 'Kofi Mensah',
    businessName: 'Mensah Farms & Agro Ltd',
    phone: '+233 24 123 4567',
    whatsapp: '+233241234567',
    email: 'kofi@mensahfarms.gh',
    region: 'Ashanti Region',
    district: 'Ejisu Municipal',
    community: 'Juaben',
    gpsAddress: 'AK-123-4567',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=300',
    farmPhoto: 'https://images.unsplash.com/photo-1595974482597-4f6c4f7be134?auto=format&fit=crop&q=80&w=800',
    verified: true,
    rating: 4.8,
    reviewsCount: 42,
    paymentDetails: {
      provider: 'MTN Mobile Money',
      accountNumber: '0241234567',
      accountName: 'Kofi Mensah'
    },
    createdAt: new Date().toISOString()
  },
  {
    id: 'prod-2',
    name: 'Abena Osei',
    businessName: 'Osei Golden Tubers Co.',
    phone: '+233 20 987 6543',
    whatsapp: '+233209876543',
    email: 'abena@oseitubers.gh',
    region: 'Bono Region',
    district: 'Techiman Municipal',
    community: 'Tuobodom',
    gpsAddress: 'BO-456-7890',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=300',
    farmPhoto: 'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&q=80&w=800',
    verified: true,
    rating: 4.9,
    reviewsCount: 68,
    paymentDetails: {
      provider: 'Telecel Cash',
      accountNumber: '0209876543',
      accountName: 'Abena Osei'
    },
    createdAt: new Date().toISOString()
  },
  {
    id: 'prod-3',
    name: 'Alhassan Yakubu',
    businessName: 'Savanna Grains & Livestock Hub',
    phone: '+233 26 555 7890',
    whatsapp: '+233265557890',
    email: 'alhassan@savannagrains.gh',
    region: 'Northern Region',
    district: 'Tamale Metropolitan',
    community: 'Sagnarigu',
    gpsAddress: 'NR-789-0123',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=300',
    farmPhoto: 'https://images.unsplash.com/photo-1560493676-04071c5f467b?auto=format&fit=crop&q=80&w=800',
    verified: true,
    rating: 4.7,
    reviewsCount: 31,
    paymentDetails: {
      provider: 'AT Money',
      accountNumber: '0265557890',
      accountName: 'Alhassan Yakubu'
    },
    createdAt: new Date().toISOString()
  }
];

let products: Product[] = [
  {
    id: 'prod-item-1',
    producerId: 'prod-1',
    producerName: 'Mensah Farms & Agro Ltd',
    producerPhone: '+233 24 123 4567',
    producerWhatsapp: '+233241234567',
    name: 'Fresh Organic Tomatoes (Juaben Grade A)',
    category: 'Vegetables',
    description: 'Freshly harvested firm red tomatoes grown organically in Juaben, Ashanti Region. Rich in flavor, ideal for soups, stews, and commercial food supply.',
    pricePerUnit: 350,
    unit: 'crates',
    availableQuantity: 150,
    minOrderQuantity: 2,
    region: 'Ashanti Region',
    district: 'Ejisu Municipal',
    harvestDate: '2026-11-26',
    bulkDiscountPercent: 10,
    bulkMinQuantity: 10,
    deliveryOptions: ['Pickup', 'Local Delivery', 'Intercity Transport'],
    images: [
      'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1546094096-0df4bcaaa337?auto=format&fit=crop&q=80&w=800'
    ],
    featured: true,
    status: 'Active',
    createdAt: new Date().toISOString()
  },
  {
    id: 'prod-item-2',
    producerId: 'prod-2',
    producerName: 'Osei Golden Tubers Co.',
    producerPhone: '+233 20 987 6543',
    producerWhatsapp: '+233209876543',
    name: 'Techiman White Yam Tubers (Big Size)',
    category: 'Tubers and roots',
    description: 'Premium quality white yam tubers straight from Techiman market hub. Excellent starch content, neatly sorted and packaged for home or restaurant use.',
    pricePerUnit: 650,
    unit: 'bags',
    availableQuantity: 300,
    minOrderQuantity: 1,
    region: 'Bono Region',
    district: 'Techiman Municipal',
    harvestDate: '2026-11-25',
    bulkDiscountPercent: 15,
    bulkMinQuantity: 20,
    deliveryOptions: ['Pickup', 'Intercity Transport'],
    images: [
      'https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&q=80&w=800'
    ],
    featured: true,
    status: 'Active',
    createdAt: new Date().toISOString()
  },
  {
    id: 'prod-item-3',
    producerId: 'prod-3',
    producerName: 'Savanna Grains & Livestock Hub',
    producerPhone: '+233 26 555 7890',
    producerWhatsapp: '+233265557890',
    name: 'Northern White Maize (Grade 1 Cleaned)',
    category: 'Grains and cereals',
    description: 'Cleaned and dried white maize harvested from the fertile soils of Tamale. Perfect for poultry feed, flour milling, and domestic consumption.',
    pricePerUnit: 480,
    unit: 'bags',
    availableQuantity: 500,
    minOrderQuantity: 5,
    region: 'Northern Region',
    district: 'Tamale Metropolitan',
    harvestDate: '2026-11-20',
    bulkDiscountPercent: 8,
    bulkMinQuantity: 50,
    deliveryOptions: ['Pickup', 'Intercity Transport'],
    images: [
      'https://images.unsplash.com/photo-1551754655-cd27e38d2076?auto=format&fit=crop&q=80&w=800'
    ],
    featured: true,
    status: 'Active',
    createdAt: new Date().toISOString()
  },
  {
    id: 'prod-item-4',
    producerId: 'prod-1',
    producerName: 'Mensah Farms & Agro Ltd',
    producerPhone: '+233 24 123 4567',
    producerWhatsapp: '+233241234567',
    name: 'Juicy Sweet Pineapples (Smooth Cayenne)',
    category: 'Fruits',
    description: 'Export-grade sweet pineapples grown organically in the Ashanti region. Golden yellow flesh, highly aromatic and refreshing.',
    pricePerUnit: 25,
    unit: 'pieces',
    availableQuantity: 1200,
    minOrderQuantity: 10,
    region: 'Ashanti Region',
    district: 'Ejisu Municipal',
    harvestDate: '2026-11-26',
    bulkDiscountPercent: 20,
    bulkMinQuantity: 100,
    deliveryOptions: ['Pickup', 'Local Delivery'],
    images: [
      'https://images.unsplash.com/photo-1550258987-190a2d41a8ba?auto=format&fit=crop&q=80&w=800'
    ],
    featured: true,
    status: 'Active',
    createdAt: new Date().toISOString()
  },
  {
    id: 'prod-item-5',
    producerId: 'prod-3',
    producerName: 'Savanna Grains & Livestock Hub',
    producerPhone: '+233 26 555 7890',
    producerWhatsapp: '+233265557890',
    name: 'Free-Range Local Guinea Fowl',
    category: 'Livestock and poultry',
    description: 'Healthy free-range local guinea fowls raised on natural grains in Northern Ghana. Exceptional lean meat quality.',
    pricePerUnit: 120,
    unit: 'pieces',
    availableQuantity: 80,
    minOrderQuantity: 2,
    region: 'Northern Region',
    district: 'Tamale Metropolitan',
    harvestDate: '2026-11-26',
    bulkDiscountPercent: 5,
    bulkMinQuantity: 10,
    deliveryOptions: ['Pickup', 'Intercity Transport'],
    images: [
      'https://images.unsplash.com/photo-1548550023-2bdb3c5beed7?auto=format&fit=crop&q=80&w=800'
    ],
    featured: false,
    status: 'Active',
    createdAt: new Date().toISOString()
  }
];

let negotiations: Negotiation[] = [
  {
    id: 'neg-1',
    productId: 'prod-item-1',
    productName: 'Fresh Organic Tomatoes (Juaben Grade A)',
    productImage: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&q=80&w=800',
    buyerId: 'buyer-1',
    buyerName: 'Kwame Restaurant & Grill',
    buyerPhone: '+233 27 111 2222',
    producerId: 'prod-1',
    producerName: 'Mensah Farms & Agro Ltd',
    originalPrice: 350,
    quantity: 5,
    unit: 'crates',
    history: [
      {
        sender: 'buyer',
        price: 320,
        message: 'Hello, we are buying 5 crates for our restaurant in Accra. Can you do GH₵ 320 per crate?',
        timestamp: new Date(Date.now() - 3600000 * 2).toISOString()
      },
      {
        sender: 'producer',
        price: 335,
        message: 'Thanks Kwame. Transport to Accra is quite high, but we can meet halfway at GH₵ 335.',
        timestamp: new Date(Date.now() - 3600000).toISOString()
      }
    ],
    currentOfferPrice: 335,
    status: 'Counter-offered',
    createdAt: new Date(Date.now() - 3600000 * 3).toISOString()
  }
];

let orders: Order[] = [
  {
    id: 'GH-AGRO-8821',
    buyerName: 'Akosua Serwaa',
    buyerPhone: '+233 24 999 8888',
    buyerEmail: 'akosua@gmail.com',
    deliveryAddress: 'Plot 14, East Legon Residential Area',
    region: 'Greater Accra Region',
    district: 'Ayawaso West Municipal',
    items: [
      {
        productId: 'prod-item-2',
        productName: 'Techiman White Yam Tubers (Big Size)',
        productImage: 'https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&q=80&w=800',
        price: 650,
        quantity: 2,
        unit: 'bags',
        producerId: 'prod-2',
        producerName: 'Osei Golden Tubers Co.'
      }
    ],
    subtotal: 1300,
    deliveryFee: 60,
    commissionRate: 0.05,
    platformCommission: 65,
    producerPayout: 1235,
    totalAmount: 1360,
    paymentMethod: 'MTN Mobile Money',
    paymentReference: 'PAYSTACK_REF_99382910',
    paymentStatus: 'Paid',
    orderStatus: 'In Transit',
    deliveryPartner: 'Ghana Post Logistics',
    createdAt: new Date(Date.now() - 86400000).toISOString()
  }
];

let reviews: Review[] = [
  {
    id: 'rev-1',
    productId: 'prod-item-2',
    productName: 'Techiman White Yam Tubers (Big Size)',
    producerId: 'prod-2',
    buyerName: 'Akosua Serwaa',
    rating: 5,
    productQuality: 5,
    producerReliability: 5,
    communication: 5,
    deliveryExperience: 4,
    comment: 'Very fresh yams! Delivered right on time to East Legon. Will definitely buy again from Osei Golden Tubers.',
    verifiedPurchase: true,
    createdAt: new Date().toISOString()
  }
];

let deliveryPartners: DeliveryPartner[] = [
  {
    id: 'del-1',
    name: 'Ghana Post Logistics',
    type: 'Ghana Post / Logistics',
    phone: '+233 30 266 8164',
    regionsCovered: ['All 16 Regions of Ghana'],
    activeOrdersCount: 14,
    rating: 4.6
  },
  {
    id: 'del-2',
    name: 'DHL Express Ghana (Domestic Cargo)',
    type: 'Courier',
    phone: '+233 30 221 3000',
    regionsCovered: ['Greater Accra', 'Ashanti', 'Western', 'Northern'],
    activeOrdersCount: 8,
    rating: 4.8
  },
  {
    id: 'del-3',
    name: 'AgroTransit Bulk Haulage',
    type: 'Bulk Truck Operator',
    phone: '+233 24 400 1122',
    regionsCovered: ['Bono', 'Ashanti', 'Greater Accra', 'Central'],
    activeOrdersCount: 5,
    rating: 4.7
  }
];

let platformSettings = {
  commissionRate: 0.05, // 5%
  platformName: 'HavliahAgroCnnect',
  currency: 'GH₵',
  supportPhone: '+233 30 200 0000'
};

const app = express();
app.use(express.json());

// API Routes
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.get('/api/products', (req, res) => {
  const { category, region, search, featured, producerId } = req.query;
  let result = [...products];

  if (category && category !== 'All') {
    result = result.filter(p => p.category.toLowerCase() === String(category).toLowerCase());
  }
  if (region && region !== 'All') {
    result = result.filter(p => p.region.toLowerCase() === String(region).toLowerCase());
  }
  if (producerId) {
    result = result.filter(p => p.producerId === String(producerId));
  }
  if (featured === 'true') {
    result = result.filter(p => p.featured);
  }
  if (search) {
    const q = String(search).toLowerCase();
    result = result.filter(p => 
      p.name.toLowerCase().includes(q) || 
      p.description.toLowerCase().includes(q) ||
      p.producerName.toLowerCase().includes(q) ||
      p.region.toLowerCase().includes(q) ||
      p.district.toLowerCase().includes(q)
    );
  }

  res.json(result);
});

app.get('/api/products/:id', (req, res) => {
  const prod = products.find(p => p.id === req.params.id);
  if (!prod) return res.status(404).json({ error: 'Product not found' });
  res.json(prod);
});

app.post('/api/products', (req, res) => {
  const data = req.body;
  const newProduct: Product = {
    id: 'prod-item-' + Date.now(),
    producerId: data.producerId || 'prod-1',
    producerName: data.producerName || 'Mensah Farms & Agro Ltd',
    producerPhone: data.producerPhone || '+233 24 123 4567',
    producerWhatsapp: data.producerWhatsapp || '+233241234567',
    name: data.name,
    category: data.category,
    description: data.description,
    pricePerUnit: Number(data.pricePerUnit),
    unit: data.unit || 'kg',
    availableQuantity: Number(data.availableQuantity),
    minOrderQuantity: Number(data.minOrderQuantity) || 1,
    region: data.region || 'Ashanti Region',
    district: data.district || 'Ejisu Municipal',
    harvestDate: data.harvestDate || new Date().toISOString().split('T')[0],
    bulkDiscountPercent: Number(data.bulkDiscountPercent) || 0,
    bulkMinQuantity: Number(data.bulkMinQuantity) || 10,
    deliveryOptions: data.deliveryOptions || ['Pickup', 'Local Delivery'],
    images: data.images && data.images.length > 0 ? data.images : ['https://images.unsplash.com/photo-1595974482597-4f6c4f7be134?auto=format&fit=crop&q=80&w=800'],
    featured: Boolean(data.featured),
    status: 'Active',
    createdAt: new Date().toISOString()
  };
  products.unshift(newProduct);
  res.status(201).json(newProduct);
});

app.get('/api/producers', (req, res) => {
  res.json(producers);
});

app.get('/api/producers/:id', (req, res) => {
  const p = producers.find(x => x.id === req.params.id);
  if (!p) return res.status(404).json({ error: 'Producer not found' });
  res.json(p);
});

app.post('/api/producers', (req, res) => {
  const data = req.body;
  const newProd: Producer = {
    id: 'prod-' + Date.now(),
    name: data.name,
    businessName: data.businessName,
    phone: data.phone,
    whatsapp: data.whatsapp || data.phone,
    email: data.email,
    region: data.region,
    district: data.district,
    community: data.community,
    gpsAddress: data.gpsAddress || '',
    avatar: data.avatar || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=300',
    farmPhoto: data.farmPhoto || 'https://images.unsplash.com/photo-1595974482597-4f6c4f7be134?auto=format&fit=crop&q=80&w=800',
    verified: false,
    rating: 5.0,
    reviewsCount: 0,
    paymentDetails: data.paymentDetails || {
      provider: 'MTN Mobile Money',
      accountNumber: data.phone,
      accountName: data.name
    },
    createdAt: new Date().toISOString()
  };
  producers.push(newProd);
  res.status(201).json(newProd);
});

app.get('/api/negotiations', (req, res) => {
  const { buyerId, producerId } = req.query;
  let result = [...negotiations];
  if (buyerId) result = result.filter(n => n.buyerId === buyerId);
  if (producerId) result = result.filter(n => n.producerId === producerId);
  res.json(result);
});

app.post('/api/negotiations', (req, res) => {
  const data = req.body;
  const prod = products.find(p => p.id === data.productId);
  if (!prod) return res.status(404).json({ error: 'Product not found' });

  const newNeg: Negotiation = {
    id: 'neg-' + Date.now(),
    productId: prod.id,
    productName: prod.name,
    productImage: prod.images[0] || '',
    buyerId: data.buyerId || 'buyer-1',
    buyerName: data.buyerName || 'Consumer Buyer',
    buyerPhone: data.buyerPhone || '+233 24 000 0000',
    producerId: prod.producerId,
    producerName: prod.producerName,
    originalPrice: prod.pricePerUnit,
    quantity: Number(data.quantity) || 1,
    unit: prod.unit,
    history: [
      {
        sender: 'buyer',
        price: Number(data.proposedPrice),
        message: data.message || 'Initial price offer for negotiation.',
        timestamp: new Date().toISOString()
      }
    ],
    currentOfferPrice: Number(data.proposedPrice),
    status: 'Pending',
    createdAt: new Date().toISOString()
  };
  negotiations.unshift(newNeg);
  res.status(201).json(newNeg);
});

app.put('/api/negotiations/:id', (req, res) => {
  const { action, price, message } = req.body; // action: 'counter' | 'accept' | 'reject'
  const neg = negotiations.find(n => n.id === req.params.id);
  if (!neg) return res.status(404).json({ error: 'Negotiation not found' });

  if (action === 'accept') {
    neg.status = 'Accepted';
    neg.history.push({
      sender: 'producer',
      price: neg.currentOfferPrice,
      message: message || 'Offer accepted! Proceed to checkout with agreed price.',
      timestamp: new Date().toISOString()
    });
  } else if (action === 'reject') {
    neg.status = 'Rejected';
    neg.history.push({
      sender: 'producer',
      price: neg.currentOfferPrice,
      message: message || 'Offer rejected by producer.',
      timestamp: new Date().toISOString()
    });
  } else if (action === 'counter') {
    neg.status = 'Counter-offered';
    neg.currentOfferPrice = Number(price);
    neg.history.push({
      sender: 'producer',
      price: Number(price),
      message: message || `Counteroffer submitted: GH₵ ${price} per ${neg.unit}`,
      timestamp: new Date().toISOString()
    });
  }

  res.json(neg);
});

app.get('/api/orders', (req, res) => {
  const { producerId, buyerPhone } = req.query;
  let result = [...orders];
  if (producerId) {
    result = result.filter(o => o.items.some(i => i.producerId === producerId));
  }
  if (buyerPhone) {
    result = result.filter(o => o.buyerPhone === buyerPhone);
  }
  res.json(result);
});

app.post('/api/orders', (req, res) => {
  const data = req.body;
  const subtotal = data.items.reduce((acc: number, item: any) => acc + (item.price * item.quantity), 0);
  const deliveryFee = Number(data.deliveryFee) || 50;
  const commissionRate = platformSettings.commissionRate;
  const platformCommission = Math.round(subtotal * commissionRate * 100) / 100;
  const producerPayout = Math.round((subtotal - platformCommission) * 100) / 100;
  const totalAmount = subtotal + deliveryFee;

  const newOrder: Order = {
    id: 'GH-AGRO-' + Math.floor(1000 + Math.random() * 9000),
    buyerName: data.buyerName,
    buyerPhone: data.buyerPhone,
    buyerEmail: data.buyerEmail || 'buyer@gmail.com',
    deliveryAddress: data.deliveryAddress,
    region: data.region || 'Greater Accra Region',
    district: data.district || 'Accra Metropolitan',
    items: data.items,
    subtotal,
    deliveryFee,
    commissionRate,
    platformCommission,
    producerPayout,
    totalAmount,
    paymentMethod: data.paymentMethod || 'MTN Mobile Money',
    paymentReference: 'PAYSTACK_TX_' + Math.random().toString(36).substring(7).toUpperCase(),
    paymentStatus: 'Paid',
    orderStatus: 'Payment Confirmed',
    deliveryPartner: data.deliveryPartner || 'Ghana Post Logistics',
    createdAt: new Date().toISOString()
  };

  orders.unshift(newOrder);
  res.status(201).json(newOrder);
});

app.put('/api/orders/:id/status', (req, res) => {
  const { orderStatus } = req.body;
  const ord = orders.find(o => o.id === req.params.id);
  if (!ord) return res.status(404).json({ error: 'Order not found' });
  ord.orderStatus = orderStatus;
  res.json(ord);
});

app.get('/api/admin/stats', (req, res) => {
  const totalRevenue = orders.reduce((acc, o) => acc + o.totalAmount, 0);
  const totalCommission = orders.reduce((acc, o) => acc + o.platformCommission, 0);
  const activeProductsCount = products.filter(p => p.status === 'Active').length;
  const producersCount = producers.length;
  const ordersCount = orders.length;

  res.json({
    totalRevenue,
    totalCommission,
    activeProductsCount,
    producersCount,
    ordersCount,
    commissionRate: platformSettings.commissionRate
  });
});

app.put('/api/admin/settings', (req, res) => {
  const { commissionRate } = req.body;
  if (commissionRate !== undefined) {
    platformSettings.commissionRate = Number(commissionRate);
  }
  res.json(platformSettings);
});

app.get('/api/reviews', (req, res) => {
  const { producerId, productId } = req.query;
  let result = [...reviews];
  if (producerId) result = result.filter(r => r.producerId === producerId);
  if (productId) result = result.filter(r => r.productId === productId);
  res.json(result);
});

app.post('/api/reviews', (req, res) => {
  const data = req.body;
  const newRev: Review = {
    id: 'rev-' + Date.now(),
    productId: data.productId,
    productName: data.productName,
    producerId: data.producerId,
    buyerName: data.buyerName || 'Verified Buyer',
    rating: Number(data.rating) || 5,
    productQuality: Number(data.productQuality) || 5,
    producerReliability: Number(data.producerReliability) || 5,
    communication: Number(data.communication) || 5,
    deliveryExperience: Number(data.deliveryExperience) || 5,
    comment: data.comment,
    verifiedPurchase: true,
    createdAt: new Date().toISOString()
  };
  reviews.unshift(newRev);

  // Update producer rating
  const prodReviews = reviews.filter(r => r.producerId === data.producerId);
  const prod = producers.find(p => p.id === data.producerId);
  if (prod && prodReviews.length > 0) {
    const avg = prodReviews.reduce((sum, r) => sum + r.rating, 0) / prodReviews.length;
    prod.rating = Math.round(avg * 10) / 10;
    prod.reviewsCount = prodReviews.length;
  }

  res.status(201).json(newRev);
});

app.get('/api/delivery-partners', (req, res) => {
  res.json(deliveryPartners);
});

// AI Gemini assistant integration for agricultural advisory & crop market insights in Ghana
app.post('/api/ai/advisory', async (req, res) => {
  try {
    const { prompt } = req.body;
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return res.json({ response: "Gemini API key is not configured in environment secrets." });
    }

    // Dynamic import of @google/genai
    const { GoogleGenAI } = await import('@google/genai');
    const ai = new GoogleGenAI({ apiKey });
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `You are an expert agricultural extension officer and market analyst for HavliahAgroCnnect, helping farmers and buyers in Ghana. Answer this agricultural or market query accurately, professionally, and tailored to the Ghanaian context (mentioning regions, weather patterns, pricing trends in GHS, or pest management if relevant): ${prompt}`
    });

    res.json({ response: response.text });
  } catch (error: any) {
    console.error('AI Advisory Error:', error);
    res.status(500).json({ error: error.message || 'AI advisory generation failed' });
  }
});

// Setup Vite middleware in development
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    if (fs.existsSync(distPath)) {
      app.use(express.static(distPath));
      app.get('*', (req, res) => {
        res.sendFile(path.resolve(distPath, 'index.html'));
      });
    }
  }

  const port = Number(process.env.PORT) || 3000;
  app.listen(port, '0.0.0.0', () => {
    console.log(`HavliahAgroCnnect server running at http://localhost:${port}`);
  });
}

startServer();
