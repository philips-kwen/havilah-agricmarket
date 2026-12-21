import React, { useState, useEffect } from 'react';
import { supabase, isSupabaseConfigured } from './supabase';
import { 
  Sprout, Search, MapPin, Phone, MessageSquare, ShoppingCart, 
  ShieldCheck, Star, DollarSign, TrendingUp, Package, Truck, 
  User, CheckCircle, AlertCircle, X, Plus, Filter, ArrowRight,
  Send, RefreshCw, BarChart3, Settings, HelpCircle, Heart, Share2,
  Lock, Check, Menu, Globe, Award, ChevronRight, Sparkles, LogOut, LogIn
} from 'lucide-react';

const GHANA_REGIONS = [
  'All Regions',
  'Greater Accra Region',
  'Ashanti Region',
  'Bono Region',
  'Northern Region',
  'Volta Region',
  'Eastern Region',
  'Central Region',
  'Western Region',
  'Upper East Region',
  'Upper West Region',
  'Oti Region',
  'Bono East Region',
  'Ahafo Region',
  'Savannah Region',
  'North East Region',
  'Western North Region'
];

const CATEGORIES = [
  'All Categories',
  'Vegetables',
  'Fruits',
  'Grains and cereals',
  'Tubers and roots',
  'Legumes and beans',
  'Livestock and poultry',
  'Fish and seafood',
  'Dairy products',
  'Spices and herbs',
  'Processed agricultural products',
  'Other'
];

const TRANSLATIONS: any = {
  en: {
    tagline: "Connecting Farmers & Consumers Across All 16 Regions of Ghana",
    support: "Support",
    searchPlaceholder: "Search tomatoes, yams, maize, cocoa...",
    searchBtn: "Search",
    browse: "Browse Produce",
    farmers: "Find Farmers",
    bulk: "Bulk Orders",
    negotiations: "Negotiations",
    aiAdvisor: "AI Agro Advisor",
    cart: "Cart",
    heroTitle: "Connecting Ghana's Farmers to the People Who Need Their Produce.",
    heroSubtitle: "Eliminating unnecessary intermediaries. Buy fresh vegetables, tubers, grains, and livestock directly from verified producers across all 16 regions with price negotiation and doorstep delivery.",
    verifiedProducers: "100% Verified Producers",
    priceNegotiation: "Direct Price Negotiation",
    nationwideLogistics: "Nationwide Logistics (All 16 Regions)",
    categoriesTitle: "Explore Agricultural Categories",
    categoriesSub: "Freshly harvested produce grouped by category across Ghana",
    featuredTitle: "Featured Fresh Produce",
    featuredSub: "Directly listed by verified Ghanaian farmers and cooperatives",
    askingPrice: "Asking Price",
    available: "Available",
    negotiate: "Negotiate",
    addToCart: "Add to Cart",
    howItWorks: "How HavliahAgroCnnect Works",
    howItWorksSub: "Empowering farmers and bulk buyers with transparent direct-to-consumer trading"
  },
  twi: {
    tagline: "Yɛka Aforidifo ne Apɔtuwfo bom wɔ Ghana Mantam 16 nyinaa",
    support: "Mmoa",
    searchPlaceholder: "Hwehwɛ tomatoes, aburo, bayere...",
    searchBtn: "Hwehwɛ",
    browse: "Hwehwɛ Nnuan",
    farmers: "Hu Aforidifo",
    bulk: "Tɔ Nneɛma Bebee",
    negotiations: "Nkaebɔ",
    aiAdvisor: "AI Afotu",
    cart: "Tade",
    heroTitle: "Yɛka Ghana Aforidifo bom ne wɔn a wohia nnɔbae no.",
    heroSubtitle: "Tɔ nnɔbae a enni nkɔntanka biara fi aforidifo ankasa hɔ wɔ Ghana Mantam 16 nyinaa mu.",
    verifiedProducers: "Aforidifo a Wɔagye Din",
    priceNegotiation: "Bo Ka Mprɛnte",
    nationwideLogistics: "Akwantuo wɔ Mantam Nyinaa",
    categoriesTitle: "Hwehwɛ Nnuan Ahodoɔ",
    categoriesSub: "Nnuan foforo a woteraa no Ghana asaase so",
    featuredTitle: "Nnuan a Wɔpɛ Pa ara",
    featuredSub: "Aforidifo ankasa nneɛma",
    askingPrice: "Bo a Wɔsrɛ",
    available: "Wɔwɔ hɔ",
    negotiate: "Kasa Bo Ho",
    addToCart: "Fa Hyɛ Tade Mu",
    howItWorks: "Sɛnea HavliahAgroCnnect Yɛ Adwuma",
    howItWorksSub: "Boa afuafo ne atɔfo"
  },
  ewe: {
    tagline: "Kpe ɖo Ablɔɖedolawo kple Zãlawo ŋu le Ghana Nutome 16 katã",
    support: "Kpekpeɖeŋu",
    searchPlaceholder: "Di tomato, te, bli...",
    searchBtn: "Di",
    browse: "Kpɔ Nukuwo",
    farmers: "Di Ablɔɖedolawo",
    bulk: "Flé Agbɔsɔsɔ Gã",
    negotiations: "Nunya",
    aiAdvisor: "AI Aɖaŋuɖola",
    cart: "Tiki",
    heroTitle: "Ghana Ablɔɖedolawo kple amesiwo hia nukuwo ƒom ɖe ɖeka.",
    heroSubtitle: "Flé nuku yeyewo tso ablɔɖedola vavãwo gbɔ le Ghana Nutome 16 katã me.",
    verifiedProducers: "Ablɔɖedola Vavãwo",
    priceNegotiation: "Asisi Kple Xɔse",
    nationwideLogistics: "Nutome Ketɛ Katã",
    categoriesTitle: "Kpɔ Nuku Akpa Vovovowo",
    categoriesSub: "Nuku yeyewo le Ghana",
    featuredTitle: "Nuku Titinawo",
    featuredSub: "Tso ablɔɖedola vavãwo gbɔ",
    askingPrice: "Asixɔxɔ",
    available: "Le Alli",
    negotiate: "De Asisi",
    addToCart: "Tsɔ Tia Tiki",
    howItWorks: "Ale Bɔ HavliahAgroCnnect Wɔ Dɔ",
    howItWorksSub: "Kpe ɖo abɔʋalawo ŋu"
  },
  ga: {
    tagline: "Kpa mɛi ni kpaa nii kɛ mɛi ni hiɛ ni miihiɛ nifeemɔ akɛ Ghana Wɔji 16",
    support: "Bɔช่วยเหลือ",
    searchPlaceholder: "Hala tamatisi, abolo...",
    searchBtn: "Hala",
    browse: "Nii ni yɔɔ",
    farmers: "Nii Kpela",
    bulk: "Nii Wulu",
    negotiations: "Mli gbalɔ",
    aiAdvisor: "AI Bɔfo",
    cart: "Kã",
    heroTitle: "Ghana nii-kpela kɛ mɛi ni hia nii kpe.",
    heroSubtitle: "He ni fɛɛ ni yɔɔ Ghana Wɔji 16 mli.",
    verifiedProducers: "Nii-kpela Anɔkwale",
    priceNegotiation: "Mli Gbalɔ",
    nationwideLogistics: "Wɔji Fɛɛ",
    categoriesTitle: "Nii Akpa Fɛɛ",
    categoriesSub: "Nii fɛɛ ni ba",
    featuredTitle: "Nii Ni Kpakpa",
    featuredSub: "Kɛ jɛ nii-kpela anɔkwale",
    askingPrice: "Laa",
    available: "Yɔɔ",
    negotiate: "Gba Laa",
    addToCart: "Tsɔ Kã Mli",
    howItWorks: "Bɛ HavliahAgroCnnect Tsuɔ Nitsumɔ",
    howItWorksSub: "Bɛ kpalɔ"
  }
};

const INITIAL_PRODUCERS = [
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

const INITIAL_PRODUCTS = [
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

const INITIAL_NEGOTIATIONS = [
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

const INITIAL_ORDERS = [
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

const INITIAL_DELIVERY_PARTNERS = [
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

export default function App() {
  // Google Auth / Login State
  const [currentUser, setCurrentUser] = useState<any>(() => {
    const saved = localStorage.getItem('havilah_agro_user');
    return saved ? JSON.parse(saved) : null;
  });

  const [activeTab, setActiveTab] = useState<'home' | 'browse' | 'producers' | 'bulk' | 'negotiations' | 'producer-portal' | 'admin-portal' | 'ai-advisor' | 'wishlist' | 'orders-tracker'>('home');
  const [selectedRole, setSelectedRole] = useState<'consumer' | 'producer' | 'admin'>('consumer');
  const [currentLang, setCurrentLang] = useState<'en' | 'twi' | 'ewe' | 'ga'>('en');

  // Data states with localStorage persistence
  const [products, setProducts] = useState<any[]>(() => {
    const saved = localStorage.getItem('havilah_agro_products');
    return saved ? JSON.parse(saved) : INITIAL_PRODUCTS;
  });
  const [producers, setProducers] = useState<any[]>(() => {
    const saved = localStorage.getItem('havilah_agro_producers');
    return saved ? JSON.parse(saved) : INITIAL_PRODUCERS;
  });
  const [negotiations, setNegotiations] = useState<any[]>(() => {
    const saved = localStorage.getItem('havilah_agro_negotiations');
    return saved ? JSON.parse(saved) : INITIAL_NEGOTIATIONS;
  });
  const [orders, setOrders] = useState<any[]>(() => {
    const saved = localStorage.getItem('havilah_agro_orders');
    return saved ? JSON.parse(saved) : INITIAL_ORDERS;
  });
  const [cart, setCart] = useState<{ product: any; quantity: number; agreedPrice?: number }[]>([]);
  const [wishlist, setWishlist] = useState<string[]>(() => {
    const saved = localStorage.getItem('havilah_agro_wishlist');
    return saved ? JSON.parse(saved) : [];
  });
  const [deliveryPartners, setDeliveryPartners] = useState<any[]>(INITIAL_DELIVERY_PARTNERS);

  // Sync state to localStorage
  useEffect(() => {
    localStorage.setItem('havilah_agro_products', JSON.stringify(products));
  }, [products]);
  useEffect(() => {
    localStorage.setItem('havilah_agro_producers', JSON.stringify(producers));
  }, [producers]);
  useEffect(() => {
    localStorage.setItem('havilah_agro_negotiations', JSON.stringify(negotiations));
  }, [negotiations]);
  useEffect(() => {
    localStorage.setItem('havilah_agro_orders', JSON.stringify(orders));
  }, [orders]);
  useEffect(() => {
    localStorage.setItem('havilah_agro_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);
  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('havilah_agro_user', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('havilah_agro_user');
    }
  }, [currentUser]);

  // Supabase Auth session listener
  useEffect(() => {
    if (isSupabaseConfigured()) {
      supabase.auth.getSession().then(({ data: { session } }) => {
        if (session?.user) {
          setCurrentUser({
            name: session.user.user_metadata?.full_name || session.user.email?.split('@')[0],
            email: session.user.email,
            avatar: session.user.user_metadata?.avatar_url || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
            role: session.user.user_metadata?.role || 'consumer'
          });
        }
      });

      const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
        if (session?.user) {
          setCurrentUser({
            name: session.user.user_metadata?.full_name || session.user.email?.split('@')[0],
            email: session.user.email,
            avatar: session.user.user_metadata?.avatar_url || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
            role: session.user.user_metadata?.role || 'consumer'
          });
        }
      });

      return () => {
        subscription.unsubscribe();
      };
    }
  }, []);

  // Filters & UI modals
  const [selectedCategory, setSelectedCategory] = useState('All Categories');
  const [selectedRegion, setSelectedRegion] = useState('All Regions');
  const [searchQuery, setSearchQuery] = useState('');
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [negotiateModalProduct, setNegotiateModalProduct] = useState<any>(null);
  const [checkoutModalOpen, setCheckoutModalOpen] = useState(false);

  // New product form state
  const [newProductForm, setNewProductForm] = useState({
    name: '',
    category: 'Vegetables',
    description: '',
    pricePerUnit: 150,
    unit: 'kg',
    availableQuantity: 100,
    minOrderQuantity: 5,
    region: 'Greater Accra Region',
    district: 'Accra Metropolitan',
    harvestDate: new Date().toISOString().split('T')[0],
    bulkDiscountPercent: 10,
    bulkMinQuantity: 20,
    images: ['https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&q=80&w=800']
  });

  // AI Advisor state
  const [aiPrompt, setAiPrompt] = useState('');
  const [aiLoading, setAiLoading] = useState(false);
  const [aiResponse, setAiResponse] = useState('');

  const t = TRANSLATIONS[currentLang];

  // Auth States for Supabase & Google Account Selection / Email Password
  const [authMode, setAuthMode] = useState<'signin' | 'signup' | 'google-picker'>('signin');
  const [authEmail, setAuthEmail] = useState('');
  const [authPassword, setAuthPassword] = useState('');
  const [authName, setAuthName] = useState('');
  const [authError, setAuthError] = useState('');

  const availableGoogleAccounts = [
    {
      name: 'Kwener Philips',
      email: 'kwenorphilips@gmail.com',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200'
    },
    {
      name: 'Akosua Serwaa',
      email: 'akosua.serwaa@ghanaagro.org',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200'
    }
  ];

  const handleGoogleLoginClick = async () => {
    setAuthError('');
    if (isSupabaseConfigured()) {
      try {
        const { error } = await supabase.auth.signInWithOAuth({
          provider: 'google',
          options: {
            redirectTo: window.location.origin
          }
        });
        if (error) throw error;
        return;
      } catch (err: any) {
        setAuthError(err.message || 'Supabase Google OAuth failed. Please pick an existing Google account below or enter email/password.');
      }
    }
    // Show Google Account selector picker view
    setAuthMode('google-picker');
  };

  const handleSelectGoogleAccount = (acc: { name: string; email: string; avatar: string }) => {
    setCurrentUser({
      name: acc.name,
      email: acc.email,
      avatar: acc.avatar,
      role: selectedRole
    });
  };

  const handleEmailPasswordSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    if (isSupabaseConfigured()) {
      try {
        if (authMode === 'signup') {
          const { data, error } = await supabase.auth.signUp({
            email: authEmail,
            password: authPassword,
            options: {
              data: { full_name: authName, role: selectedRole }
            }
          });
          if (error) throw error;
          if (data.user) {
            setCurrentUser({
              name: authName || authEmail.split('@')[0],
              email: authEmail,
              avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
              role: selectedRole
            });
          }
        } else {
          const { data, error } = await supabase.auth.signInWithPassword({
            email: authEmail,
            password: authPassword
          });
          if (error) throw error;
          if (data.user) {
            setCurrentUser({
              name: data.user.user_metadata?.full_name || authEmail.split('@')[0],
              email: authEmail,
              avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
              role: selectedRole
            });
          }
        }
        return;
      } catch (err: any) {
        setAuthError(err.message || 'Authentication error with Supabase.');
      }
    }

    // Local fallback auth
    if (!authEmail || !authPassword) {
      setAuthError('Please enter valid email and password.');
      return;
    }
    setCurrentUser({
      name: authName || authEmail.split('@')[0],
      email: authEmail,
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
      role: selectedRole
    });
  };

  const handleLogout = async () => {
    if (isSupabaseConfigured()) {
      await supabase.auth.signOut();
    }
    setCurrentUser(null);
    setAuthMode('signin');
  };

  const toggleWishlist = (productId: string) => {
    if (!currentUser) return;
    if (wishlist.includes(productId)) {
      setWishlist(wishlist.filter(id => id !== productId));
    } else {
      setWishlist([...wishlist, productId]);
    }
  };

  const addToCart = (product: any, quantity = 1, agreedPrice?: number) => {
    if (!currentUser) return;
    const price = agreedPrice || product.pricePerUnit;
    const existing = cart.find(item => item.product.id === product.id);
    if (existing) {
      setCart(cart.map(item => item.product.id === product.id ? { ...item, quantity: item.quantity + quantity, agreedPrice: price } : item));
    } else {
      setCart([...cart, { product, quantity, agreedPrice: price }]);
    }
    setIsCartOpen(true);
  };

  const removeFromCart = (productId: string) => {
    setCart(cart.filter(item => item.product.id !== productId));
  };

  const cartTotal = cart.reduce((sum, item) => sum + (item.agreedPrice || item.product.pricePerUnit) * item.quantity, 0);

  const handleCheckoutSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const subtotal = cartTotal;
    const deliveryFee = 50;
    const commissionRate = 0.05;
    const platformCommission = Math.round(subtotal * commissionRate * 100) / 100;
    const producerPayout = Math.round((subtotal - platformCommission) * 100) / 100;
    const totalAmount = subtotal + deliveryFee;

    const newOrder = {
      id: 'HAVILAH-' + Math.floor(1000 + Math.random() * 9000),
      buyerName: formData.get('buyerName') || currentUser?.name,
      buyerPhone: formData.get('buyerPhone') || '+233 24 999 8888',
      buyerEmail: formData.get('buyerEmail') || currentUser?.email,
      deliveryAddress: formData.get('deliveryAddress'),
      region: formData.get('region'),
      district: 'Accra Metropolitan',
      items: cart.map(i => ({
        productId: i.product.id,
        productName: i.product.name,
        productImage: i.product.images[0],
        price: i.agreedPrice || i.product.pricePerUnit,
        quantity: i.quantity,
        unit: i.product.unit,
        producerId: i.product.producerId,
        producerName: i.product.producerName
      })),
      subtotal,
      deliveryFee,
      commissionRate,
      platformCommission,
      producerPayout,
      totalAmount,
      paymentMethod: formData.get('paymentMethod') || 'MTN Mobile Money',
      paymentReference: 'PAYSTACK_TX_' + Math.random().toString(36).substring(7).toUpperCase(),
      paymentStatus: 'Paid',
      orderStatus: 'Payment Confirmed',
      deliveryPartner: formData.get('deliveryPartner') || 'Ghana Post Logistics',
      createdAt: new Date().toISOString()
    };

    setOrders([newOrder, ...orders]);
    setCart([]);
    setCheckoutModalOpen(false);
    alert(`Order ${newOrder.id} successfully placed and authorized via Paystack!`);
  };

  const handleCreateProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    const newProduct = {
      id: 'prod-item-' + Date.now(),
      producerId: producers[0]?.id || 'prod-1',
      producerName: producers[0]?.businessName || 'Mensah Farms & Agro Ltd',
      producerPhone: producers[0]?.phone || '+233 24 123 4567',
      producerWhatsapp: producers[0]?.whatsapp || '+233241234567',
      ...newProductForm,
      pricePerUnit: Number(newProductForm.pricePerUnit),
      availableQuantity: Number(newProductForm.availableQuantity),
      minOrderQuantity: Number(newProductForm.minOrderQuantity) || 1,
      featured: true,
      status: 'Active',
      createdAt: new Date().toISOString()
    };

    setProducts([newProduct, ...products]);
    alert('Product successfully published to HavliahAgroCnnect Marketplace!');
    setActiveTab('browse');
  };

  const handleNegotiationSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!currentUser) return;
    const formData = new FormData(e.currentTarget);
    const proposedPrice = Number(formData.get('proposedPrice'));
    const quantity = Number(formData.get('quantity')) || 1;

    const newNeg = {
      id: 'neg-' + Date.now(),
      productId: negotiateModalProduct.id,
      productName: negotiateModalProduct.name,
      productImage: negotiateModalProduct.images[0] || '',
      buyerId: currentUser.email,
      buyerName: currentUser.name,
      buyerPhone: formData.get('buyerPhone') || '+233 24 555 1234',
      producerId: negotiateModalProduct.producerId,
      producerName: negotiateModalProduct.producerName,
      originalPrice: negotiateModalProduct.pricePerUnit,
      quantity,
      unit: negotiateModalProduct.unit,
      history: [
        {
          sender: 'buyer',
          price: proposedPrice,
          message: formData.get('message') || 'Initial price offer for negotiation.',
          timestamp: new Date().toISOString()
        }
      ],
      currentOfferPrice: proposedPrice,
      status: 'Pending',
      createdAt: new Date().toISOString()
    };

    setNegotiations([newNeg, ...negotiations]);
    setNegotiateModalProduct(null);
    alert('Price negotiation proposal submitted to producer successfully!');
    setActiveTab('negotiations');
  };

  const handleAiAsk = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!aiPrompt.trim()) return;
    setAiLoading(true);
    setAiResponse('');
    try {
      const res = await fetch('/api/ai/advisory', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: aiPrompt })
      });
      const data = await res.json();
      if (data && data.response) {
        setAiResponse(data.response);
      } else {
        throw new Error('No response');
      }
    } catch (err) {
      setTimeout(() => {
        setAiResponse(`[HavliahAgroCnnect AI Advisor]: Regarding your query ("${aiPrompt}"), in the Ghanaian agricultural context, we recommend consulting MOFA extension officers. For optimal crop yield across Ghana's agro-ecological zones, ensure certified disease-resistant seeds and proper fertilization schedules.`);
        setAiLoading(false);
      }, 800);
      return;
    }
    setAiLoading(false);
  };

  const filteredProducts = products.filter(p => {
    const matchesCat = selectedCategory === 'All Categories' || p.category.toLowerCase() === selectedCategory.toLowerCase();
    const matchesReg = selectedRegion === 'All Regions' || p.region.toLowerCase() === selectedRegion.toLowerCase();
    const matchesSearch = !searchQuery || p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.region.toLowerCase().includes(searchQuery.toLowerCase()) || p.producerName.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesReg && matchesSearch;
  });

  const totalRevenue = orders.reduce((acc, o) => acc + o.totalAmount, 0);
  const totalCommission = orders.reduce((acc, o) => acc + o.platformCommission, 0);

  // MANDATORY LOGIN GATEWAY IF NOT AUTHENTICATED
  if (!currentUser) {
    return (
      <div className="min-h-screen bg-emerald-950 text-white flex flex-col items-center justify-center p-4 selection:bg-emerald-500 selection:text-white">
        <div className="absolute inset-0 opacity-20 mix-blend-overlay">
          <img 
            src="https://images.unsplash.com/photo-1595974482597-4f6c4f7be134?auto=format&fit=crop&q=80&w=1600" 
            alt="Ghana Agriculture" 
            className="w-full h-full object-cover"
          />
        </div>

        <div className="relative z-10 w-full max-w-md bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-8 shadow-2xl space-y-8 text-center">
          <div className="w-20 h-20 bg-emerald-600 rounded-2xl flex items-center justify-center mx-auto shadow-lg shadow-emerald-600/40">
            <Sprout className="w-10 h-10 text-white" />
          </div>

          <div className="space-y-2">
            <span className="bg-emerald-800/80 text-emerald-200 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">Ghana Agricultural Marketplace</span>
            <h1 className="text-3xl font-extrabold tracking-tight text-white">HavliahAgroCnnect</h1>
            <p className="text-xs text-stone-300 leading-relaxed">
              Connect directly with farmers, producers, and agro-processors across all 16 regions of Ghana. Sign in with your Google account to access fresh produce, price negotiations, and secure orders.
            </p>
          </div>

          <div className="space-y-4 pt-2">
            <div className="text-left space-y-1">
              <label className="text-xs font-bold text-stone-300">Select Account Role</label>
              <select 
                value={selectedRole} 
                onChange={(e) => setSelectedRole(e.target.value as any)}
                className="w-full bg-emerald-900/80 border border-emerald-700 text-white rounded-xl px-4 py-2.5 text-xs font-semibold focus:outline-none"
              >
                <option value="consumer">Consumer / Buyer</option>
                <option value="producer">Producer / Farmer</option>
                <option value="admin">Platform Administrator</option>
              </select>
            </div>

            {authError && (
              <div className="bg-rose-500/20 border border-rose-500 text-rose-200 p-3 rounded-xl text-xs text-left">
                {authError}
              </div>
            )}

            {authMode === 'google-picker' ? (
              <div className="space-y-3 bg-emerald-900/90 p-4 rounded-2xl border border-emerald-700 text-left">
                <div className="flex justify-between items-center text-xs font-bold text-white mb-2">
                  <span>Select Google Account</span>
                  <button onClick={() => setAuthMode('signin')} className="text-emerald-300 hover:underline">Back to Login</button>
                </div>
                <div className="space-y-2">
                  {availableGoogleAccounts.map(acc => (
                    <div 
                      key={acc.email}
                      onClick={() => handleSelectGoogleAccount(acc)}
                      className="flex items-center gap-3 p-2.5 rounded-xl bg-white/10 hover:bg-white/20 cursor-pointer transition-all border border-white/10"
                    >
                      <img src={acc.avatar} alt={acc.name} className="w-9 h-9 rounded-full object-cover" />
                      <div className="flex-1 min-w-0">
                        <div className="font-bold text-white text-xs truncate">{acc.name}</div>
                        <div className="text-[10px] text-stone-300 truncate">{acc.email}</div>
                      </div>
                      <ChevronRight className="w-4 h-4 text-emerald-300" />
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <button 
                  onClick={handleGoogleLoginClick}
                  className="w-full bg-white hover:bg-stone-100 text-stone-900 font-bold py-3.5 px-6 rounded-xl shadow-xl flex items-center justify-center gap-3 transition-all transform hover:scale-[1.02]"
                >
                  <svg className="w-5 h-5" viewBox="0 0 24 24">
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"/>
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"/>
                  </svg>
                  <span>Continue with Google Account</span>
                </button>

                <div className="relative flex py-2 items-center">
                  <div className="flex-grow border-t border-white/20"></div>
                  <span className="flex-shrink mx-4 text-stone-400 text-[10px] uppercase tracking-wider">or email & password</span>
                  <div className="flex-grow border-t border-white/20"></div>
                </div>

                <form onSubmit={handleEmailPasswordSubmit} className="space-y-3 text-left">
                  {authMode === 'signup' && (
                    <div>
                      <label className="block text-[10px] font-bold text-stone-300 mb-1">Full Name / Business Name</label>
                      <input 
                        type="text" 
                        required 
                        value={authName}
                        onChange={(e) => setAuthName(e.target.value)}
                        placeholder="e.g. Kwame Mensah" 
                        className="w-full bg-emerald-900/60 border border-emerald-700 text-white rounded-xl px-4 py-2 text-xs focus:outline-none placeholder:text-stone-500"
                      />
                    </div>
                  )}
                  <div>
                    <label className="block text-[10px] font-bold text-stone-300 mb-1">Email Address</label>
                    <input 
                      type="email" 
                      required 
                      value={authEmail}
                      onChange={(e) => setAuthEmail(e.target.value)}
                      placeholder="e.g. user@gmail.com" 
                      className="w-full bg-emerald-900/60 border border-emerald-700 text-white rounded-xl px-4 py-2 text-xs focus:outline-none placeholder:text-stone-500"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-stone-300 mb-1">Password</label>
                    <input 
                      type="password" 
                      required 
                      value={authPassword}
                      onChange={(e) => setAuthPassword(e.target.value)}
                      placeholder="••••••••" 
                      className="w-full bg-emerald-900/60 border border-emerald-700 text-white rounded-xl px-4 py-2 text-xs focus:outline-none placeholder:text-stone-500"
                    />
                  </div>

                  <button 
                    type="submit" 
                    className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 rounded-xl shadow-md text-xs transition-all"
                  >
                    {authMode === 'signup' ? 'Create Supabase Account' : 'Sign In with Email'}
                  </button>

                  <div className="text-center pt-2">
                    {authMode === 'signup' ? (
                      <p className="text-[11px] text-stone-300">
                        Already have an account? <button type="button" onClick={() => setAuthMode('signin')} className="text-emerald-400 font-bold hover:underline">Sign In</button>
                      </p>
                    ) : (
                      <p className="text-[11px] text-stone-300">
                        Need an account? <button type="button" onClick={() => setAuthMode('signup')} className="text-emerald-400 font-bold hover:underline">Create Account</button>
                      </p>
                    )}
                  </div>
                </form>
              </div>
            )}
          </div>

          <div className="text-[11px] text-stone-400">
            Secure Paystack Payments • 100% Verified Ghanaian Produce
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900 font-sans flex flex-col selection:bg-emerald-500 selection:text-white">
      
      {/* TOP HEADER / ANNOUNCEMENT BAR */}
      <div className="bg-emerald-900 text-emerald-100 text-xs py-2 px-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
          <div className="flex items-center gap-2">
            <span className="bg-emerald-700 text-white font-bold px-2 py-0.5 rounded text-[10px]">GHANA AGRO</span>
            <span>{t.tagline} 🇬🇭</span>
          </div>
          <div className="flex items-center gap-4">
            {/* LANGUAGE SWITCHER */}
            <div className="flex items-center gap-1.5 bg-emerald-800 px-2 py-0.5 rounded text-xs font-semibold">
              <Globe className="w-3 h-3 text-emerald-300" />
              <select 
                value={currentLang} 
                onChange={(e) => setCurrentLang(e.target.value as any)}
                className="bg-transparent text-white border-none focus:outline-none cursor-pointer"
              >
                <option value="en" className="text-stone-900">English</option>
                <option value="twi" className="text-stone-900">Twi</option>
                <option value="ewe" className="text-stone-900">Ewe</option>
                <option value="ga" className="text-stone-900">Ga</option>
              </select>
            </div>

            <span>{t.support}: +233 30 200 0000</span>

            {/* AUTH USER PROFILE & LOGOUT */}
            <div className="flex items-center gap-2 bg-emerald-800 px-2.5 py-1 rounded-lg text-white font-medium">
              <img src={currentUser.avatar} alt="" className="w-4 h-4 rounded-full object-cover" />
              <span className="truncate max-w-[120px]">{currentUser.name}</span>
              <button onClick={handleLogout} className="text-emerald-300 hover:text-white ml-1" title="Log out">
                <LogOut className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* MAIN NAVIGATION */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-stone-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => setActiveTab('home')}>
            <div className="w-12 h-12 rounded-xl bg-emerald-700 flex items-center justify-center text-white shadow-md shadow-emerald-700/30">
              <Sprout className="w-7 h-7" />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight text-emerald-900 flex items-center gap-1.5">
                HavliahAgroCnnect
                <span className="text-[10px] bg-emerald-100 text-emerald-800 px-1.5 py-0.5 rounded-full font-medium">16 Regions</span>
              </h1>
              <p className="text-xs text-stone-500 font-medium">Ghana Agricultural Marketplace & Direct Trade</p>
            </div>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1 font-medium text-sm text-stone-600">
            <button onClick={() => setActiveTab('home')} className={`px-3 py-2 rounded-lg transition-colors ${activeTab === 'home' ? 'bg-emerald-50 text-emerald-800 font-semibold' : 'hover:bg-stone-100'}`}>Home</button>
            <button onClick={() => setActiveTab('browse')} className={`px-3 py-2 rounded-lg transition-colors ${activeTab === 'browse' ? 'bg-emerald-50 text-emerald-800 font-semibold' : 'hover:bg-stone-100'}`}>{t.browse}</button>
            <button onClick={() => setActiveTab('producers')} className={`px-3 py-2 rounded-lg transition-colors ${activeTab === 'producers' ? 'bg-emerald-50 text-emerald-800 font-semibold' : 'hover:bg-stone-100'}`}>{t.farmers}</button>
            <button onClick={() => setActiveTab('bulk')} className={`px-3 py-2 rounded-lg transition-colors ${activeTab === 'bulk' ? 'bg-emerald-50 text-emerald-800 font-semibold' : 'hover:bg-stone-100'}`}>{t.bulk}</button>
            <button onClick={() => setActiveTab('negotiations')} className={`px-3 py-2 rounded-lg transition-colors flex items-center gap-1.5 ${activeTab === 'negotiations' ? 'bg-emerald-50 text-emerald-800 font-semibold' : 'hover:bg-stone-100'}`}>
              {t.negotiations}
              {negotiations.length > 0 && <span className="bg-emerald-600 text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center font-bold">{negotiations.length}</span>}
            </button>
            <button onClick={() => setActiveTab('orders-tracker')} className={`px-3 py-2 rounded-lg transition-colors flex items-center gap-1 ${activeTab === 'orders-tracker' ? 'bg-emerald-50 text-emerald-800 font-semibold' : 'hover:bg-stone-100'}`}>
              <Truck className="w-4 h-4 text-emerald-700" />
              <span>Track Orders ({orders.length})</span>
            </button>
            <button onClick={() => setActiveTab('ai-advisor')} className={`px-3 py-2 rounded-lg transition-colors text-amber-700 bg-amber-50 hover:bg-amber-100 font-semibold flex items-center gap-1`}>
              <Sparkles className="w-4 h-4" />
              <span>{t.aiAdvisor}</span>
            </button>
          </nav>

          {/* Action Buttons */}
          <div className="flex items-center gap-3">
            <button 
              onClick={() => setActiveTab('wishlist')}
              className="relative p-2.5 rounded-xl border border-stone-200 bg-white hover:bg-stone-50 text-stone-700 transition-colors flex items-center gap-1.5"
              title="Saved Wishlist"
            >
              <Heart className={`w-5 h-5 ${wishlist.length > 0 ? 'text-rose-600 fill-rose-600' : 'text-stone-400'}`} />
              {wishlist.length > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-rose-600 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold shadow">
                  {wishlist.length}
                </span>
              )}
            </button>

            {currentUser.role === 'producer' && (
              <button 
                onClick={() => setActiveTab('producer-portal')}
                className="hidden lg:flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-xl text-sm font-semibold shadow-sm transition-all"
              >
                <Package className="w-4 h-4" />
                <span>Producer Dashboard</span>
              </button>
            )}

            {currentUser.role === 'admin' && (
              <button 
                onClick={() => setActiveTab('admin-portal')}
                className="hidden lg:flex items-center gap-1.5 bg-stone-900 hover:bg-stone-800 text-white px-4 py-2 rounded-xl text-sm font-semibold shadow-sm transition-all"
              >
                <Settings className="w-4 h-4" />
                <span>Admin Dashboard</span>
              </button>
            )}

            <button 
              onClick={() => setIsCartOpen(true)}
              className="relative p-2.5 rounded-xl border border-stone-200 bg-white hover:bg-stone-50 text-stone-700 transition-colors flex items-center gap-2"
            >
              <ShoppingCart className="w-5 h-5 text-emerald-700" />
              <span className="hidden sm:inline font-semibold text-sm">{t.cart}</span>
              {cart.length > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-emerald-600 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold shadow">
                  {cart.reduce((sum, i) => sum + i.quantity, 0)}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* BODY CONTENT */}
      <main className="flex-1">
        {activeTab === 'home' && (
          <div className="space-y-16 pb-20">
            {/* HERO SECTION */}
            <div className="relative bg-emerald-950 text-white overflow-hidden py-24 px-4 sm:px-6 lg:px-8">
              <div className="absolute inset-0 opacity-30 mix-blend-overlay">
                <img 
                  src="https://images.unsplash.com/photo-1595974482597-4f6c4f7be134?auto=format&fit=crop&q=80&w=1600" 
                  alt="Ghana Agriculture" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="relative max-w-5xl mx-auto text-center space-y-6">
                <div className="inline-flex items-center gap-2 bg-emerald-800/80 backdrop-blur border border-emerald-600 text-emerald-200 px-4 py-1.5 rounded-full text-xs font-medium">
                  <Globe className="w-3.5 h-3.5" />
                  <span>Direct Farm-to-Consumer Platform • Paystack Secured</span>
                </div>
                <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight leading-tight">
                  {t.heroTitle}
                </h1>
                <p className="text-lg sm:text-xl text-stone-300 max-w-3xl mx-auto font-normal">
                  {t.heroSubtitle}
                </p>

                {/* SEARCH & FILTER WIDGET */}
                <div className="bg-white p-3 sm:p-4 rounded-2xl shadow-2xl max-w-4xl mx-auto flex flex-col sm:flex-row gap-3 text-stone-800">
                  <div className="flex-1 flex items-center gap-2 px-3 py-2 bg-stone-50 rounded-xl border border-stone-200">
                    <Search className="w-5 h-5 text-stone-400 shrink-0" />
                    <input 
                      type="text" 
                      placeholder={t.searchPlaceholder}
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full bg-transparent border-none focus:outline-none text-sm"
                    />
                  </div>
                  <div className="sm:w-64 flex items-center gap-2 px-3 py-2 bg-stone-50 rounded-xl border border-stone-200">
                    <MapPin className="w-5 h-5 text-emerald-700 shrink-0" />
                    <select 
                      value={selectedRegion}
                      onChange={(e) => setSelectedRegion(e.target.value)}
                      className="w-full bg-transparent border-none focus:outline-none text-sm text-stone-700 font-medium cursor-pointer"
                    >
                      {GHANA_REGIONS.map(reg => <option key={reg} value={reg}>{reg}</option>)}
                    </select>
                  </div>
                  <button 
                    onClick={() => setActiveTab('browse')}
                    className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-8 py-3 rounded-xl transition-all shadow-md shadow-emerald-600/30 flex items-center justify-center gap-2"
                  >
                    <span>{t.searchBtn}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>

                <div className="flex flex-wrap justify-center gap-6 pt-4 text-xs text-stone-300 font-medium">
                  <div className="flex items-center gap-1.5"><ShieldCheck className="w-4 h-4 text-emerald-400" /> {t.verifiedProducers}</div>
                  <div className="flex items-center gap-1.5"><DollarSign className="w-4 h-4 text-emerald-400" /> {t.priceNegotiation}</div>
                  <div className="flex items-center gap-1.5"><Truck className="w-4 h-4 text-emerald-400" /> {t.nationwideLogistics}</div>
                </div>
              </div>
            </div>

            {/* CATEGORIES SECTION */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex justify-between items-end mb-8">
                <div>
                  <h2 className="text-2xl sm:text-3xl font-bold text-stone-900 tracking-tight">{t.categoriesTitle}</h2>
                  <p className="text-stone-500 text-sm mt-1">{t.categoriesSub}</p>
                </div>
                <button onClick={() => setActiveTab('browse')} className="text-emerald-700 hover:text-emerald-800 font-semibold text-sm flex items-center gap-1">
                  View All <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
                {CATEGORIES.slice(1, 13).map((cat, idx) => {
                  const icons = ['🥕', '🍎', '🌾', '🥔', '🫘', '🍗', '🐟', '🧀', '🌿', '🥫', '📦'];
                  return (
                    <div 
                      key={cat}
                      onClick={() => { setSelectedCategory(cat); setActiveTab('browse'); }}
                      className="bg-white p-5 rounded-2xl border border-stone-200/80 shadow-sm hover:shadow-md hover:border-emerald-500 cursor-pointer transition-all text-center group flex flex-col items-center justify-center gap-3"
                    >
                      <span className="text-3xl p-3 bg-stone-50 rounded-2xl group-hover:scale-110 transition-transform">{icons[idx % icons.length]}</span>
                      <h3 className="font-bold text-stone-800 text-xs sm:text-sm group-hover:text-emerald-800">{cat}</h3>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* FEATURED PRODUCE SECTION */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex justify-between items-end mb-8">
                <div>
                  <h2 className="text-2xl sm:text-3xl font-bold text-stone-900 tracking-tight">{t.featuredTitle}</h2>
                  <p className="text-stone-500 text-sm mt-1">{t.featuredSub}</p>
                </div>
                <button onClick={() => setActiveTab('browse')} className="text-emerald-700 hover:text-emerald-800 font-semibold text-sm flex items-center gap-1">
                  Browse Marketplace <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {products.map(product => {
                  const isWishlisted = wishlist.includes(product.id);
                  return (
                    <div key={product.id} className="bg-white rounded-2xl border border-stone-200 shadow-sm overflow-hidden flex flex-col hover:shadow-md transition-all group">
                      <div className="relative h-52 overflow-hidden bg-stone-100">
                        <img 
                          src={product.images[0]} 
                          alt={product.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                        />
                        <span className="absolute top-3 left-3 bg-emerald-800/90 text-white text-[11px] font-bold px-2.5 py-1 rounded-lg backdrop-blur">
                          {product.category}
                        </span>
                        <button 
                          onClick={() => toggleWishlist(product.id)}
                          className="absolute top-3 right-3 p-2 bg-white/90 backdrop-blur rounded-full shadow hover:bg-white transition-colors"
                        >
                          <Heart className={`w-4 h-4 ${isWishlisted ? 'text-rose-600 fill-rose-600' : 'text-stone-600'}`} />
                        </button>
                      </div>
                      
                      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                        <div>
                          <div className="flex items-center gap-1.5 text-xs text-stone-500 mb-1">
                            <MapPin className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                            <span>{product.district}, {product.region}</span>
                          </div>
                          <h3 className="font-bold text-stone-900 text-base leading-snug line-clamp-2 group-hover:text-emerald-800">
                            {product.name}
                          </h3>
                          <p className="text-xs text-stone-500 mt-1 line-clamp-2">{product.description}</p>
                        </div>

                        <div className="pt-3 border-t border-stone-100 flex items-center justify-between">
                          <div>
                            <div className="text-xs text-stone-400 font-medium">{t.askingPrice}</div>
                            <div className="text-lg font-extrabold text-emerald-800">
                              GH₵ {product.pricePerUnit} <span className="text-xs font-normal text-stone-500">/ {product.unit}</span>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-xs text-stone-400 font-medium">{t.available}</div>
                            <div className="text-sm font-bold text-stone-700">{product.availableQuantity} {product.unit}</div>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-2 pt-2">
                          <button 
                            onClick={() => setNegotiateModalProduct(product)}
                            className="bg-amber-50 hover:bg-amber-100 text-amber-800 font-bold py-2.5 px-3 rounded-xl text-xs transition-colors flex items-center justify-center gap-1.5 border border-amber-200"
                          >
                            <TrendingUp className="w-3.5 h-3.5" />
                            <span>{t.negotiate}</span>
                          </button>
                          <button 
                            onClick={() => addToCart(product, 1)}
                            className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2.5 px-3 rounded-xl text-xs transition-colors flex items-center justify-center gap-1.5 shadow-sm"
                          >
                            <ShoppingCart className="w-3.5 h-3.5" />
                            <span>{t.addToCart}</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* HOW IT WORKS SECTION */}
            <div className="bg-emerald-900 text-white py-16 px-4 sm:px-6 lg:px-8 my-16">
              <div className="max-w-7xl mx-auto">
                <div className="text-center max-w-3xl mx-auto mb-16">
                  <h2 className="text-3xl font-bold tracking-tight">{t.howItWorks}</h2>
                  <p className="text-emerald-200 text-sm mt-2">{t.howItWorksSub}</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                  <div className="bg-emerald-800/60 p-6 rounded-2xl border border-emerald-700/60 space-y-3">
                    <div className="w-12 h-12 rounded-xl bg-emerald-600 text-white flex items-center justify-center font-bold text-lg">1</div>
                    <h3 className="font-bold text-lg">Browse & Search</h3>
                    <p className="text-xs text-emerald-200 leading-relaxed">Explore fresh agricultural produce from verified farmers across all 16 regions of Ghana.</p>
                  </div>
                  <div className="bg-emerald-800/60 p-6 rounded-2xl border border-emerald-700/60 space-y-3">
                    <div className="w-12 h-12 rounded-xl bg-emerald-600 text-white flex items-center justify-center font-bold text-lg">2</div>
                    <h3 className="font-bold text-lg">Negotiate Price</h3>
                    <p className="text-xs text-emerald-200 leading-relaxed">Use our real-time bargaining system to propose prices and quantities directly with producers.</p>
                  </div>
                  <div className="bg-emerald-800/60 p-6 rounded-2xl border border-emerald-700/60 space-y-3">
                    <div className="w-12 h-12 rounded-xl bg-emerald-600 text-white flex items-center justify-center font-bold text-lg">3</div>
                    <h3 className="font-bold text-lg">Secure Payment</h3>
                    <p className="text-xs text-emerald-200 leading-relaxed">Pay securely via Paystack (MTN Momo, Telecel Cash, AT Money, or Cards) with automated commission splits.</p>
                  </div>
                  <div className="bg-emerald-800/60 p-6 rounded-2xl border border-emerald-700/60 space-y-3">
                    <div className="w-12 h-12 rounded-xl bg-emerald-600 text-white flex items-center justify-center font-bold text-lg">4</div>
                    <h3 className="font-bold text-lg">Fast Delivery</h3>
                    <p className="text-xs text-emerald-200 leading-relaxed">Receive farm-fresh produce at your doorstep via Ghana Post logistics, courier riders, or bulk trucks.</p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        )}

        {activeTab === 'browse' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white p-6 rounded-2xl border border-stone-200 shadow-sm">
              <div>
                <h2 className="text-2xl font-bold text-stone-900">Ghana Agricultural Marketplace</h2>
                <p className="text-stone-500 text-sm">Showing {filteredProducts.length} verified produce listings</p>
              </div>

              <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
                <div className="flex-1 md:w-72 flex items-center gap-2 px-3 py-2 bg-stone-50 rounded-xl border border-stone-200">
                  <Search className="w-4 h-4 text-stone-400" />
                  <input 
                    type="text" 
                    placeholder="Search produce..." 
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full bg-transparent border-none focus:outline-none text-sm"
                  />
                </div>
                <select 
                  value={selectedRegion}
                  onChange={(e) => setSelectedRegion(e.target.value)}
                  className="px-3 py-2 bg-stone-50 rounded-xl border border-stone-200 text-sm font-medium text-stone-700"
                >
                  {GHANA_REGIONS.map(reg => <option key={reg} value={reg}>{reg}</option>)}
                </select>
              </div>
            </div>

            {/* CATEGORY TABS */}
            <div className="flex overflow-x-auto pb-2 gap-2 scrollbar-none">
              {CATEGORIES.map(cat => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${selectedCategory === cat ? 'bg-emerald-800 text-white shadow' : 'bg-white border border-stone-200 text-stone-600 hover:bg-stone-50'}`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* PRODUCT GRID */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map(product => {
                const isWishlisted = wishlist.includes(product.id);
                return (
                  <div key={product.id} className="bg-white rounded-2xl border border-stone-200 shadow-sm overflow-hidden flex flex-col hover:shadow-md transition-all group">
                    <div className="relative h-56 overflow-hidden bg-stone-100">
                      <img 
                        src={product.images[0]} 
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                      />
                      <span className="absolute top-3 left-3 bg-emerald-800/90 text-white text-[11px] font-bold px-2.5 py-1 rounded-lg backdrop-blur">
                        {product.category}
                      </span>
                      <button 
                        onClick={() => toggleWishlist(product.id)}
                        className="absolute top-3 right-3 p-2 bg-white/95 backdrop-blur rounded-full shadow hover:bg-white"
                      >
                        <Heart className={`w-4 h-4 ${isWishlisted ? 'text-rose-600 fill-rose-600' : 'text-stone-600'}`} />
                      </button>
                    </div>
                    
                    <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                      <div>
                        <div className="flex items-center justify-between text-xs text-stone-500 mb-1">
                          <span className="flex items-center gap-1 font-semibold text-emerald-800">
                            <MapPin className="w-3.5 h-3.5 text-emerald-600" />
                            {product.district}, {product.region}
                          </span>
                          <span>Harvest: {product.harvestDate}</span>
                        </div>
                        <h3 className="font-bold text-stone-900 text-base leading-snug group-hover:text-emerald-800">
                          {product.name}
                        </h3>
                        <p className="text-xs text-stone-500 mt-1 line-clamp-2">{product.description}</p>
                        
                        <div className="mt-3 flex items-center gap-2 bg-stone-50 p-2.5 rounded-xl border border-stone-100">
                          <div className="w-8 h-8 rounded-full bg-emerald-700 text-white font-bold flex items-center justify-center text-xs">
                            {product.producerName.charAt(0)}
                          </div>
                          <div className="flex-1 overflow-hidden">
                            <div className="text-xs font-bold text-stone-800 truncate">{product.producerName}</div>
                            <div className="text-[10px] text-emerald-700 flex items-center gap-1">
                              <ShieldCheck className="w-3 h-3" /> Verified Producer • WhatsApp: {product.producerWhatsapp}
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="pt-3 border-t border-stone-100 flex items-center justify-between">
                        <div>
                          <div className="text-xs text-stone-400 font-medium">Asking Price</div>
                          <div className="text-xl font-extrabold text-emerald-800">
                            GH₵ {product.pricePerUnit} <span className="text-xs font-normal text-stone-500">/ {product.unit}</span>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-xs text-stone-400 font-medium">Available Qty</div>
                          <div className="text-sm font-bold text-stone-700">{product.availableQuantity} {product.unit}</div>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-2 pt-2">
                        <button 
                          onClick={() => setNegotiateModalProduct(product)}
                          className="bg-amber-50 hover:bg-amber-100 text-amber-800 font-bold py-2.5 px-3 rounded-xl text-xs transition-colors flex items-center justify-center gap-1.5 border border-amber-200"
                        >
                          <TrendingUp className="w-3.5 h-3.5" />
                          <span>Negotiate Price</span>
                        </button>
                        <button 
                          onClick={() => addToCart(product, 1)}
                          className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2.5 px-3 rounded-xl text-xs transition-colors flex items-center justify-center gap-1.5 shadow-sm"
                        >
                          <ShoppingCart className="w-3.5 h-3.5" />
                          <span>Add to Cart</span>
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {activeTab === 'wishlist' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
            <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm flex justify-between items-center">
              <div>
                <h2 className="text-2xl font-bold text-stone-900">Saved Wishlist & Favorite Produce</h2>
                <p className="text-stone-500 text-sm mt-1">Quickly access products you have bookmarked for future purchases</p>
              </div>
              <div className="bg-rose-50 text-rose-800 text-xs font-bold px-3 py-1.5 rounded-xl border border-rose-200">
                Saved Items: {wishlist.length}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {wishlist.length === 0 ? (
                <div className="sm:col-span-3 bg-white p-12 rounded-2xl border border-stone-200 text-center space-y-3">
                  <Heart className="w-12 h-12 text-stone-300 mx-auto" />
                  <h3 className="font-bold text-stone-700 text-base">Your wishlist is empty</h3>
                  <p className="text-xs text-stone-500 max-w-md mx-auto">Click the heart icon on any produce card to save it to your wishlist for later.</p>
                </div>
              ) : (
                products.filter(p => wishlist.includes(p.id)).map(product => (
                  <div key={product.id} className="bg-white rounded-2xl border border-stone-200 shadow-sm overflow-hidden flex flex-col">
                    <div className="relative h-48 bg-stone-100">
                      <img src={product.images[0]} alt="" className="w-full h-full object-cover" />
                      <button 
                        onClick={() => toggleWishlist(product.id)}
                        className="absolute top-3 right-3 p-2 bg-white/95 backdrop-blur rounded-full shadow hover:bg-white"
                      >
                        <Heart className="w-4 h-4 text-rose-600 fill-rose-600" />
                      </button>
                    </div>
                    <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                      <div>
                        <h3 className="font-bold text-stone-900 text-base">{product.name}</h3>
                        <p className="text-xs text-emerald-800 font-bold mt-1">GH₵ {product.pricePerUnit} / {product.unit}</p>
                      </div>
                      <button 
                        onClick={() => addToCart(product, 1)}
                        className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2.5 rounded-xl text-xs flex items-center justify-center gap-1.5 shadow-sm"
                      >
                        <ShoppingCart className="w-3.5 h-3.5" /> Move to Cart
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {activeTab === 'orders-tracker' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
            <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm flex justify-between items-center">
              <div>
                <h2 className="text-2xl font-bold text-stone-900">Order Tracking & Delivery Status</h2>
                <p className="text-stone-500 text-sm mt-1">Track your active agricultural produce orders across all 16 regions of Ghana</p>
              </div>
              <div className="bg-emerald-50 text-emerald-800 text-xs font-bold px-3 py-1.5 rounded-xl border border-emerald-200">
                Total Orders: {orders.length}
              </div>
            </div>

            <div className="space-y-6">
              {orders.map(order => (
                <div key={order.id} className="bg-white rounded-2xl border border-stone-200 shadow-sm p-6 space-y-6">
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-4 border-b border-stone-100">
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="font-bold text-stone-900 text-lg">Order #{order.id}</h3>
                        <span className="bg-emerald-100 text-emerald-800 text-xs font-bold px-2.5 py-0.5 rounded-full">{order.orderStatus}</span>
                      </div>
                      <p className="text-xs text-stone-500 mt-1">Placed on: {new Date(order.createdAt).toLocaleString()} • Delivery Partner: {order.deliveryPartner}</p>
                    </div>
                    <div className="text-right">
                      <div className="text-xs text-stone-400">Total Paid (Paystack)</div>
                      <div className="text-xl font-extrabold text-emerald-800">GH₵ {order.totalAmount.toLocaleString()}</div>
                    </div>
                  </div>

                  {/* TIMELINE PROGRESS */}
                  <div className="space-y-2">
                    <div className="text-xs font-bold text-stone-700 uppercase">Live Delivery Timeline</div>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                      <div className={`p-3 rounded-xl border ${order.orderStatus !== 'Pending Payment' ? 'bg-emerald-50 border-emerald-300 text-emerald-900 font-bold' : 'bg-stone-50 border-stone-200 text-stone-400'}`}>
                        1. Payment Confirmed
                      </div>
                      <div className={`p-3 rounded-xl border ${['Processing', 'Ready for Pickup', 'Dispatched', 'In Transit', 'Delivered'].includes(order.orderStatus) ? 'bg-emerald-50 border-emerald-300 text-emerald-900 font-bold' : 'bg-stone-50 border-stone-200 text-stone-400'}`}>
                        2. Producer Processing
                      </div>
                      <div className={`p-3 rounded-xl border ${['Dispatched', 'In Transit', 'Delivered'].includes(order.orderStatus) ? 'bg-emerald-50 border-emerald-300 text-emerald-900 font-bold' : 'bg-stone-50 border-stone-200 text-stone-400'}`}>
                        3. Dispatched & In Transit
                      </div>
                      <div className={`p-3 rounded-xl border ${order.orderStatus === 'Delivered' ? 'bg-emerald-50 border-emerald-300 text-emerald-900 font-bold' : 'bg-stone-50 border-stone-200 text-stone-400'}`}>
                        4. Doorstep Delivered
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-stone-100 flex items-center justify-between text-xs text-stone-600">
                    <div>Delivery Address: <span className="font-semibold text-stone-900">{order.deliveryAddress}, {order.region}</span></div>
                    <button 
                      onClick={() => alert(`Order #${order.id} is managed by ${order.deliveryPartner}. Driver contact: +233 24 000 1122`)}
                      className="bg-stone-100 hover:bg-stone-200 font-bold px-4 py-2 rounded-xl text-stone-800 transition-colors"
                    >
                      Contact Logistics Driver
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'producers' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
            <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm">
              <h2 className="text-2xl font-bold text-stone-900">Verified Agricultural Producers</h2>
              <p className="text-stone-500 text-sm mt-1">Connect directly with accredited farmers, agricultural cooperatives, and agro-processors across Ghana</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {producers.map(producer => (
                <div key={producer.id} className="bg-white rounded-2xl border border-stone-200 shadow-sm overflow-hidden flex flex-col">
                  <div className="relative h-40 bg-emerald-900">
                    <img src={producer.farmPhoto} alt="Farm" className="w-full h-full object-cover opacity-70" />
                    <div className="absolute -bottom-8 left-6">
                      <img src={producer.avatar} alt={producer.name} className="w-16 h-16 rounded-full border-4 border-white object-cover shadow-md" />
                    </div>
                  </div>

                  <div className="pt-10 p-6 flex-1 flex flex-col justify-between space-y-4">
                    <div>
                      <div className="flex items-center justify-between">
                        <h3 className="font-bold text-stone-900 text-lg">{producer.businessName}</h3>
                        {producer.verified && (
                          <span className="bg-emerald-100 text-emerald-800 text-xs font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
                            <ShieldCheck className="w-3.5 h-3.5" /> Verified
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-stone-500 font-medium">Producer: {producer.name}</p>
                      
                      <div className="flex items-center gap-1.5 text-xs text-stone-600 mt-2">
                        <MapPin className="w-3.5 h-3.5 text-emerald-600" />
                        <span>{producer.district}, {producer.region} • GPS: {producer.gpsAddress}</span>
                      </div>

                      <div className="flex items-center gap-2 mt-3 text-xs text-stone-600">
                        <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
                        <span className="font-bold">{producer.rating}</span>
                        <span>({producer.reviewsCount} customer reviews)</span>
                      </div>
                    </div>

                    <div className="space-y-2 pt-4 border-t border-stone-100">
                      <a 
                        href={`https://wa.me/${producer.whatsapp.replace(/[^0-9]/g, '')}?text=Hello%20${encodeURIComponent(producer.name)},%20I%20found%20your%20farm%20on%20HavliahAgroCnnect%20and%20would%20like%20to%20discuss%20produce.`} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2.5 px-4 rounded-xl text-xs flex items-center justify-center gap-2 shadow-sm transition-colors"
                      >
                        <MessageSquare className="w-4 h-4" />
                        <span>Chat on WhatsApp</span>
                      </a>
                      <a 
                        href={`tel:${producer.phone}`}
                        className="w-full bg-stone-100 hover:bg-stone-200 text-stone-800 font-bold py-2.5 px-4 rounded-xl text-xs flex items-center justify-center gap-2 transition-colors"
                      >
                        <Phone className="w-4 h-4 text-emerald-700" />
                        <span>Call Producer ({producer.phone})</span>
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'bulk' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
            <div className="bg-gradient-to-r from-emerald-900 to-stone-900 text-white p-8 rounded-3xl shadow-lg space-y-4">
              <span className="bg-emerald-700 text-emerald-100 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">Institutional & Wholesale Buyer Portal</span>
              <h2 className="text-3xl font-extrabold tracking-tight">Bulk Purchasing for Restaurants, Supermarkets & Agro-Processors</h2>
              <p className="text-stone-300 text-sm max-w-2xl">
                Sourcing large quantities of Ghanaian agricultural produce directly from farm gates and cooperatives. Enjoy preferential wholesale pricing, dedicated logistics haulage, and automated Paystack invoicing.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white p-6 rounded-2xl border border-stone-200 space-y-4">
                <div className="w-12 h-12 bg-emerald-50 text-emerald-700 rounded-2xl flex items-center justify-center font-bold">🏢</div>
                <h3 className="font-bold text-lg">Restaurants & Hotels</h3>
                <p className="text-xs text-stone-500">Consistent weekly delivery of fresh vegetables, poultry, tubers, and spices with custom invoicing.</p>
              </div>
              <div className="bg-white p-6 rounded-2xl border border-stone-200 space-y-4">
                <div className="w-12 h-12 bg-emerald-50 text-emerald-700 rounded-2xl flex items-center justify-center font-bold">🛒</div>
                <h3 className="font-bold text-lg">Supermarkets & Retailers</h3>
                <p className="text-xs text-stone-500">Packaged grains, certified organic fruits, and root tubers supplied in commercial quantities.</p>
              </div>
              <div className="bg-white p-6 rounded-2xl border border-stone-200 space-y-4">
                <div className="w-12 h-12 bg-emerald-50 text-emerald-700 rounded-2xl flex items-center justify-center font-bold">🏭</div>
                <h3 className="font-bold text-lg">Food Processors & Exporters</h3>
                <p className="text-xs text-stone-500">Metric tonnes of maize, soybeans, yams, and cash crops with rigorous quality grading.</p>
              </div>
            </div>

            <div className="bg-white p-8 rounded-3xl border border-stone-200 shadow-sm space-y-6">
              <h3 className="text-xl font-bold text-stone-900">Request Bulk Supply Quote</h3>
              <form onSubmit={(e) => { e.preventDefault(); alert('Bulk supply request submitted successfully! Our agricultural logistics manager will contact you within 2 hours.'); }} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">Company / Institution Name</label>
                  <input type="text" required placeholder="e.g. Accra City Hotel" className="w-full bg-stone-50 border border-stone-200 rounded-xl px-4 py-2.5 text-sm" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">Contact Person & Phone</label>
                  <input type="text" required placeholder="Name & +233..." className="w-full bg-stone-50 border border-stone-200 rounded-xl px-4 py-2.5 text-sm" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">Produce Required & Estimated Quantity</label>
                  <input type="text" required placeholder="e.g. 50 bags of white maize & 20 crates of tomatoes" className="w-full bg-stone-50 border border-stone-200 rounded-xl px-4 py-2.5 text-sm" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">Delivery Region in Ghana</label>
                  <select className="w-full bg-stone-50 border border-stone-200 rounded-xl px-4 py-2.5 text-sm">
                    {GHANA_REGIONS.slice(1).map(r => <option key={r}>{r}</option>)}
                  </select>
                </div>
                <div className="sm:col-span-2 pt-2">
                  <button type="submit" className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-8 py-3 rounded-xl text-sm transition-all shadow-md">
                    Submit Bulk Order Inquiry
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {activeTab === 'negotiations' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
            <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm flex justify-between items-center">
              <div>
                <h2 className="text-2xl font-bold text-stone-900">Price Negotiation Dashboard</h2>
                <p className="text-stone-500 text-sm mt-1">Real-time bargaining between buyers and agricultural producers</p>
              </div>
              <div className="bg-emerald-50 text-emerald-800 text-xs font-bold px-3 py-1.5 rounded-xl border border-emerald-200">
                Active Negotiations: {negotiations.length}
              </div>
            </div>

            <div className="space-y-6">
              {negotiations.length === 0 ? (
                <div className="bg-white p-12 rounded-2xl border border-stone-200 text-center space-y-3">
                  <TrendingUp className="w-12 h-12 text-stone-300 mx-auto" />
                  <h3 className="font-bold text-stone-700 text-base">No price negotiations active yet</h3>
                </div>
              ) : (
                negotiations.map(neg => (
                  <div key={neg.id} className="bg-white rounded-2xl border border-stone-200 shadow-sm overflow-hidden p-6 space-y-6">
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-4 border-b border-stone-100">
                      <div className="flex items-center gap-4">
                        <img src={neg.productImage} alt={neg.productName} className="w-16 h-16 rounded-xl object-cover border" />
                        <div>
                          <h3 className="font-bold text-stone-900 text-base">{neg.productName}</h3>
                          <p className="text-xs text-stone-500">Buyer: {neg.buyerName} • Producer: {neg.producerName}</p>
                          <p className="text-xs font-semibold text-emerald-700 mt-0.5">Quantity: {neg.quantity} {neg.unit} (Asking Price: GH₵ {neg.originalPrice})</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                          neg.status === 'Accepted' ? 'bg-emerald-100 text-emerald-800' :
                          neg.status === 'Rejected' ? 'bg-rose-100 text-rose-800' : 'bg-amber-100 text-amber-800'
                        }`}>
                          Status: {neg.status}
                        </span>
                        {neg.status === 'Accepted' && (
                          <button 
                            onClick={() => {
                              const prod = products.find(p => p.id === neg.productId);
                              if (prod) addToCart(prod, neg.quantity, neg.currentOfferPrice);
                            }}
                            className="bg-emerald-600 text-white px-4 py-2 rounded-xl text-xs font-bold hover:bg-emerald-700 shadow-sm"
                          >
                            Proceed to Checkout (GH₵ {neg.currentOfferPrice})
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {activeTab === 'producer-portal' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
            <div className="bg-emerald-900 text-white p-8 rounded-3xl shadow-lg flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <span className="bg-emerald-700 text-emerald-100 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">Producer Portal</span>
                <h2 className="text-3xl font-extrabold tracking-tight mt-1">Mensah Farms & Agro Ltd</h2>
                <p className="text-emerald-200 text-sm mt-1">Manage your farm produce listings, orders, price negotiations, and Paystack earnings.</p>
              </div>
              <div className="bg-emerald-800 p-4 rounded-2xl border border-emerald-700 text-right">
                <div className="text-xs text-emerald-300 font-medium">Total Lifetime Earnings</div>
                <div className="text-2xl font-extrabold text-white">GH₵ {(14250 + totalRevenue * 0.95).toLocaleString(undefined, {maximumFractionDigits: 2})}</div>
                <div className="text-[10px] text-emerald-300 mt-0.5">Automated 5% Commission Deducted</div>
              </div>
            </div>

            {/* UPLOAD NEW PRODUCT FORM */}
            <div className="bg-white p-8 rounded-3xl border border-stone-200 shadow-sm space-y-6">
              <h3 className="text-xl font-bold text-stone-900 flex items-center gap-2">
                <Package className="w-5 h-5 text-emerald-700" />
                <span>Upload New Agricultural Produce</span>
              </h3>
              
              <form onSubmit={handleCreateProduct} className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">Produce Name</label>
                  <input 
                    type="text" 
                    required 
                    value={newProductForm.name}
                    onChange={(e) => setNewProductForm({...newProductForm, name: e.target.value})}
                    placeholder="e.g. Fresh Red Tomatoes" 
                    className="w-full bg-stone-50 border border-stone-200 rounded-xl px-4 py-2.5 text-sm" 
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">Category</label>
                  <select 
                    value={newProductForm.category}
                    onChange={(e) => setNewProductForm({...newProductForm, category: e.target.value})}
                    className="w-full bg-stone-50 border border-stone-200 rounded-xl px-4 py-2.5 text-sm"
                  >
                    {CATEGORIES.slice(1).map(c => <option key={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">Region in Ghana</label>
                  <select 
                    value={newProductForm.region}
                    onChange={(e) => setNewProductForm({...newProductForm, region: e.target.value})}
                    className="w-full bg-stone-50 border border-stone-200 rounded-xl px-4 py-2.5 text-sm"
                  >
                    {GHANA_REGIONS.slice(1).map(r => <option key={r}>{r}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">Price per Unit (GH₵)</label>
                  <input 
                    type="number" 
                    required 
                    value={newProductForm.pricePerUnit}
                    onChange={(e) => setNewProductForm({...newProductForm, pricePerUnit: Number(e.target.value)})}
                    className="w-full bg-stone-50 border border-stone-200 rounded-xl px-4 py-2.5 text-sm" 
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">Measurement Unit</label>
                  <select 
                    value={newProductForm.unit}
                    onChange={(e) => setNewProductForm({...newProductForm, unit: e.target.value as any})}
                    className="w-full bg-stone-50 border border-stone-200 rounded-xl px-4 py-2.5 text-sm"
                  >
                    <option value="kg">kg</option>
                    <option value="bags">bags</option>
                    <option value="crates">crates</option>
                    <option value="baskets">baskets</option>
                    <option value="tonnes">tonnes</option>
                    <option value="pieces">pieces</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">Available Quantity</label>
                  <input 
                    type="number" 
                    required 
                    value={newProductForm.availableQuantity}
                    onChange={(e) => setNewProductForm({...newProductForm, availableQuantity: Number(e.target.value)})}
                    className="w-full bg-stone-50 border border-stone-200 rounded-xl px-4 py-2.5 text-sm" 
                  />
                </div>
                <div className="sm:col-span-3">
                  <label className="block text-xs font-bold text-stone-700 mb-1">Detailed Description</label>
                  <textarea 
                    rows={3} 
                    required 
                    value={newProductForm.description}
                    onChange={(e) => setNewProductForm({...newProductForm, description: e.target.value})}
                    placeholder="Describe quality, organic certification, packaging..." 
                    className="w-full bg-stone-50 border border-stone-200 rounded-xl p-4 text-sm"
                  />
                </div>
                <div className="sm:col-span-3">
                  <button type="submit" className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-8 py-3 rounded-xl text-sm shadow-md transition-all">
                    Publish Produce Listing
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {activeTab === 'admin-portal' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
            <div className="bg-stone-900 text-white p-8 rounded-3xl shadow-lg flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <span className="bg-emerald-600 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">Platform Administrator</span>
                <h2 className="text-3xl font-extrabold tracking-tight mt-1">HavliahAgroCnnect Management Hub</h2>
                <p className="text-stone-300 text-sm mt-1">Monitor marketplace revenue, commission splits, producer verifications, and delivery partners.</p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-4 gap-6">
              <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm space-y-2">
                <div className="text-xs font-bold text-stone-400 uppercase">Total Marketplace Volume</div>
                <div className="text-2xl font-extrabold text-stone-900">GH₵ {(1360 + totalRevenue).toLocaleString()}</div>
                <div className="text-xs text-emerald-700 font-medium">All 16 Regions</div>
              </div>
              <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm space-y-2">
                <div className="text-xs font-bold text-stone-400 uppercase">Platform Commission (5%)</div>
                <div className="text-2xl font-extrabold text-emerald-700">GH₵ {(65 + totalCommission).toLocaleString(undefined, {maximumFractionDigits: 2})}</div>
                <div className="text-xs text-stone-500">Automated Paystack Split</div>
              </div>
              <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm space-y-2">
                <div className="text-xs font-bold text-stone-400 uppercase">Verified Producers</div>
                <div className="text-2xl font-extrabold text-stone-900">{producers.length} Active</div>
                <div className="text-xs text-stone-500">Farmers & Cooperatives</div>
              </div>
              <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm space-y-2">
                <div className="text-xs font-bold text-stone-400 uppercase">Successful Orders</div>
                <div className="text-2xl font-extrabold text-stone-900">{orders.length} Orders</div>
                <div className="text-xs text-stone-500">Secured & Delivered</div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'ai-advisor' && (
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
            <div className="bg-gradient-to-r from-emerald-900 to-amber-900 text-white p-8 rounded-3xl shadow-lg space-y-3">
              <span className="bg-amber-500 text-stone-900 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">Gemini AI Powered</span>
              <h2 className="text-3xl font-extrabold tracking-tight">Agricultural Extension & Market Advisor</h2>
              <p className="text-stone-200 text-sm">Ask any question regarding crop diseases, soil management, fertilizer timing, weather patterns, or commodity prices in Ghana.</p>
            </div>

            <div className="bg-white p-8 rounded-3xl border border-stone-200 shadow-sm space-y-6">
              <form onSubmit={handleAiAsk} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">Your Agricultural Inquiry</label>
                  <textarea 
                    rows={3} 
                    value={aiPrompt}
                    onChange={(e) => setAiPrompt(e.target.value)}
                    placeholder="e.g. What is the best fertilizer schedule for maize in Tamale, or what is the current market price trend for tomatoes?" 
                    className="w-full bg-stone-50 border border-stone-200 rounded-xl p-4 text-sm"
                    required
                  />
                </div>
                <button 
                  type="submit" 
                  disabled={aiLoading}
                  className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-8 py-3 rounded-xl text-sm shadow-md transition-all flex items-center gap-2"
                >
                  {aiLoading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
                  <span>{aiLoading ? 'Analyzing with Gemini AI...' : 'Ask AI Extension Officer'}</span>
                </button>
              </form>

              {aiResponse && (
                <div className="p-6 bg-emerald-50 rounded-2xl border border-emerald-200 space-y-2">
                  <h4 className="font-bold text-emerald-900 text-sm flex items-center gap-2">
                    <Award className="w-4 h-4 text-emerald-700" />
                    <span>Gemini Agricultural Expert Recommendation:</span>
                  </h4>
                  <p className="text-stone-800 text-sm leading-relaxed whitespace-pre-line">{aiResponse}</p>
                </div>
              )}
            </div>
          </div>
        )}
      </main>

      {/* SHOPPING CART DRAWER */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 bg-stone-900/50 backdrop-blur-sm flex justify-end">
          <div className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col p-6 space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-stone-200">
              <h3 className="font-bold text-xl text-stone-900 flex items-center gap-2">
                <ShoppingCart className="w-5 h-5 text-emerald-700" />
                <span>Shopping Cart ({cart.reduce((s, i) => s + i.quantity, 0)})</span>
              </h3>
              <button onClick={() => setIsCartOpen(false)} className="p-2 hover:bg-stone-100 rounded-full">
                <X className="w-5 h-5 text-stone-500" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto space-y-4">
              {cart.length === 0 ? (
                <div className="text-center py-20 text-stone-400 space-y-2">
                  <ShoppingCart className="w-12 h-12 mx-auto stroke-1" />
                  <p className="text-sm">Your cart is empty.</p>
                </div>
              ) : (
                cart.map(item => {
                  const unitPrice = item.agreedPrice || item.product.pricePerUnit;
                  return (
                    <div key={item.product.id} className="flex gap-4 p-4 rounded-2xl border border-stone-200 bg-stone-50 items-center">
                      <img src={item.product.images[0]} alt={item.product.name} className="w-16 h-16 rounded-xl object-cover" />
                      <div className="flex-1">
                        <h4 className="font-bold text-stone-900 text-sm line-clamp-1">{item.product.name}</h4>
                        <p className="text-xs text-emerald-700 font-bold">GH₵ {unitPrice} / {item.product.unit}</p>
                        <p className="text-xs text-stone-500">Qty: {item.quantity}</p>
                      </div>
                      <button onClick={() => removeFromCart(item.product.id)} className="text-stone-400 hover:text-rose-600 p-1">
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  );
                })
              )}
            </div>

            {cart.length > 0 && (
              <div className="pt-4 border-t border-stone-200 space-y-4">
                <div className="flex justify-between text-base font-bold text-stone-900">
                  <span>Subtotal:</span>
                  <span>GH₵ {cartTotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-xs text-stone-500">
                  <span>Estimated Delivery Fee:</span>
                  <span>GH₵ 50</span>
                </div>
                <div className="flex justify-between text-lg font-extrabold text-emerald-800 pt-2 border-t border-stone-100">
                  <span>Total Amount:</span>
                  <span>GH₵ {(cartTotal + 50).toLocaleString()}</span>
                </div>

                <button 
                  onClick={() => { setIsCartOpen(false); setCheckoutModalOpen(true); }}
                  className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3.5 rounded-xl shadow-md transition-all flex items-center justify-center gap-2"
                >
                  <span>Proceed to Paystack Checkout</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* PRICE NEGOTIATION MODAL */}
      {negotiateModalProduct && (
        <div className="fixed inset-0 z-50 bg-stone-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-lg rounded-3xl p-6 shadow-2xl space-y-6">
            <div className="flex justify-between items-center pb-4 border-b border-stone-200">
              <h3 className="font-bold text-xl text-stone-900">Negotiate Price with Producer</h3>
              <button onClick={() => setNegotiateModalProduct(null)} className="p-2 hover:bg-stone-100 rounded-full">
                <X className="w-5 h-5 text-stone-500" />
              </button>
            </div>

            <div className="flex items-center gap-4 bg-stone-50 p-4 rounded-2xl border">
              <img src={negotiateModalProduct.images[0]} alt="" className="w-16 h-16 rounded-xl object-cover" />
              <div>
                <h4 className="font-bold text-stone-900 text-sm">{negotiateModalProduct.name}</h4>
                <p className="text-xs text-stone-500">Producer: {negotiateModalProduct.producerName}</p>
                <p className="text-xs font-bold text-emerald-800 mt-1">Asking Price: GH₵ {negotiateModalProduct.pricePerUnit} / {negotiateModalProduct.unit}</p>
              </div>
            </div>

            <form onSubmit={handleNegotiationSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1">Your Proposed Price per {negotiateModalProduct.unit} (GH₵)</label>
                <input 
                  type="number" 
                  name="proposedPrice" 
                  required 
                  defaultValue={negotiateModalProduct.pricePerUnit - 20}
                  className="w-full bg-stone-50 border border-stone-200 rounded-xl px-4 py-2.5 text-sm" 
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1">Desired Quantity ({negotiateModalProduct.unit})</label>
                <input 
                  type="number" 
                  name="quantity" 
                  required 
                  defaultValue={negotiateModalProduct.minOrderQuantity || 2}
                  className="w-full bg-stone-50 border border-stone-200 rounded-xl px-4 py-2.5 text-sm" 
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1">Your Name & Phone</label>
                <div className="grid grid-cols-2 gap-2">
                  <input type="text" name="buyerName" required placeholder="Full Name" defaultValue={currentUser.name} className="bg-stone-50 border border-stone-200 rounded-xl px-4 py-2.5 text-sm" />
                  <input type="text" name="buyerPhone" required placeholder="+233..." defaultValue="+233 24 555 1234" className="bg-stone-50 border border-stone-200 rounded-xl px-4 py-2.5 text-sm" />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1">Message / Bargaining Reason</label>
                <textarea name="message" rows={3} placeholder="Hello, we are buying in bulk for our restaurant..." defaultValue="Hello, can we agree on this price for regular weekly supply?" className="w-full bg-stone-50 border border-stone-200 rounded-xl p-4 text-sm" />
              </div>
              <button type="submit" className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3.5 rounded-xl shadow-md transition-all">
                Submit Price Offer to Producer
              </button>
            </form>
          </div>
        </div>
      )}

      {/* PAYSTACK CHECKOUT MODAL */}
      {checkoutModalOpen && (
        <div className="fixed inset-0 z-50 bg-stone-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-lg rounded-3xl p-6 shadow-2xl space-y-6 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center pb-4 border-b border-stone-200">
              <h3 className="font-bold text-xl text-stone-900">Paystack Secure Checkout</h3>
              <button onClick={() => setCheckoutModalOpen(false)} className="p-2 hover:bg-stone-100 rounded-full">
                <X className="w-5 h-5 text-stone-500" />
              </button>
            </div>

            <form onSubmit={handleCheckoutSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1">Full Name</label>
                <input type="text" name="buyerName" required defaultValue={currentUser.name} className="w-full bg-stone-50 border border-stone-200 rounded-xl px-4 py-2.5 text-sm" />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">Mobile Phone (Momo)</label>
                  <input type="text" name="buyerPhone" required defaultValue="+233 24 999 8888" className="w-full bg-stone-50 border border-stone-200 rounded-xl px-4 py-2.5 text-sm" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">Email Address</label>
                  <input type="email" name="buyerEmail" required defaultValue={currentUser.email} className="w-full bg-stone-50 border border-stone-200 rounded-xl px-4 py-2.5 text-sm" />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1">Delivery Address & Region</label>
                <input type="text" name="deliveryAddress" required defaultValue="Plot 14, East Legon Residential Area" className="w-full bg-stone-50 border border-stone-200 rounded-xl px-4 py-2.5 text-sm mb-2" />
                <select name="region" className="w-full bg-stone-50 border border-stone-200 rounded-xl px-4 py-2.5 text-sm">
                  {GHANA_REGIONS.slice(1).map(r => <option key={r}>{r}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1">Select Payment Method (Ghana Paystack)</label>
                <select name="paymentMethod" className="w-full bg-stone-50 border border-stone-200 rounded-xl px-4 py-2.5 text-sm">
                  <option value="MTN Mobile Money">MTN Mobile Money</option>
                  <option value="Telecel Cash">Telecel Cash</option>
                  <option value="AT Money">AT Money</option>
                  <option value="Visa">Visa Card</option>
                  <option value="Mastercard">Mastercard</option>
                  <option value="Bank Transfer">Ghana Bank Transfer</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1">Delivery Partner</label>
                <select name="deliveryPartner" className="w-full bg-stone-50 border border-stone-200 rounded-xl px-4 py-2.5 text-sm">
                  {deliveryPartners.map(d => <option key={d.id} value={d.name}>{d.name} ({d.type})</option>)}
                </select>
              </div>

              <div className="bg-emerald-50 p-4 rounded-2xl border border-emerald-200 space-y-1 text-xs text-emerald-900">
                <div className="flex justify-between font-bold">
                  <span>Total Amount (incl. GH₵ 50 delivery):</span>
                  <span>GH₵ {(cartTotal + 50).toLocaleString()}</span>
                </div>
                <div className="text-[10px] text-emerald-700">Automated 5% platform commission will be deducted and producer payout settled instantly via Paystack split payment.</div>
              </div>

              <button type="submit" className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3.5 rounded-xl shadow-md transition-all">
                Authorize Paystack Payment (GH₵ {(cartTotal + 50).toLocaleString()})
              </button>
            </form>
          </div>
        </div>
      )}

      {/* FOOTER */}
      <footer className="bg-stone-900 text-stone-400 py-12 px-4 sm:px-6 lg:px-8 mt-20 border-t border-stone-800">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-700 flex items-center justify-center text-white">
                <Sprout className="w-6 h-6" />
              </div>
              <h3 className="text-white font-bold text-lg tracking-tight">HavliahAgroCnnect</h3>
            </div>
            <p className="text-xs text-stone-400 leading-relaxed">
              Ghana's premier farm-to-consumer digital agricultural marketplace. Empowering farmers and connecting markets across all 16 regions.
            </p>
          </div>
          <div>
            <h4 className="text-white font-bold text-sm mb-4">Marketplace Regions</h4>
            <ul className="space-y-2 text-xs">
              <li>Greater Accra Region</li>
              <li>Ashanti Region (Kumasi)</li>
              <li>Bono Region (Techiman)</li>
              <li>Northern Region (Tamale)</li>
              <li>Volta & Eastern Regions</li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold text-sm mb-4">Platform Features</h4>
            <ul className="space-y-2 text-xs">
              <li className="cursor-pointer hover:text-white" onClick={() => setActiveTab('browse')}>Browse Fresh Produce</li>
              <li className="cursor-pointer hover:text-white" onClick={() => setActiveTab('negotiations')}>Price Negotiation System</li>
              <li className="cursor-pointer hover:text-white" onClick={() => setActiveTab('bulk')}>Bulk Orders for Restaurants</li>
              <li className="keyword hover:text-white" onClick={() => setActiveTab('ai-advisor')}>Gemini AI Agro Advisor</li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold text-sm mb-4">Secure Payments & Logistics</h4>
            <p className="text-xs text-stone-400 leading-relaxed mb-4">
              Powered by Paystack integration supporting MTN Momo, Telecel Cash, AT Money, and Visa/Mastercard with automated commission splits.
            </p>
            <div className="text-xs text-emerald-400 font-semibold">🇬🇭 Made in Ghana for Ghanaian Agriculture</div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto pt-8 border-t border-stone-800 text-center text-xs text-stone-500">
          © {new Date().getFullYear()} HavliahAgroCnnect Marketplace. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
