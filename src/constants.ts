import { Truck, ShieldCheck, Store, Award, Users, TrendingUp } from 'lucide-react';

export const NAV_LINKS = [
  { name: 'Home', href: '#home' },
  { name: 'Company', href: '#about' },
  { 
    name: 'Products & Services', 
    href: '#products',
    dropdown: [
      { name: 'Premium Beef', href: '#products' },
      { name: 'Fresh Pork', href: '#products' },
      { name: 'Poultry', href: '#products' },
      { name: 'Seafood', href: '#products' },
      { name: 'Logistics & Distribution', href: '#products' }
    ]
  },
  { name: 'Contact Us', href: '#contact' },
];

export const CORE_VALUES = [
  {
    title: "Customer Service Is Job Number One",
    description: "We believe in individualized service. Our team treats every client request with urgency and care, ensuring your business runs smoothly.",
    icon: Users,
  },
  {
    title: "A Legacy of Quality & Experience",
    description: "With over 100 years in business, we source the finest beef, pork, poultry, and seafood from trusted partners.",
    icon: Award,
  },
  {
    title: "Serving Chains to Family-Owned Stores",
    description: "From large corporate chains to local delis, we scale our logistics to meet the diverse needs of the Midwest food industry.",
    icon: Store,
  }
];

export const PRODUCTS = [
  {
    id: 1,
    name: "Premium Beef",
    description: "USDA Choice and Prime cuts sourced from the midwest's finest ranches.",
    image: "https://images.unsplash.com/photo-1448907503123-67254d59ca4f?fm=jpg&q=60&w=3000", 
    category: "Beef"
  },
  {
    id: 2,
    name: "Fresh Pork",
    description: "High-quality cuts perfect for processing, retail, or food service.",
    image: "https://images.unsplash.com/photo-1602470521006-aaea8b2fcc36?fm=jpg&q=60&w=3000",
    category: "Pork"
  },
  {
    id: 3,
    name: "Poultry",
    description: "Farm-fresh chicken and turkey, available in bulk or specific cuts.",
    image: "https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?fm=jpg&q=60&w=3000",
    category: "Poultry"
  },
  {
    id: 4,
    name: "Seafood",
    description: "Sustainable seafood flown in fresh to ensure ocean-to-table quality.",
    image: "https://images.unsplash.com/photo-1715227909815-9370f4f404b0?fm=jpg&q=60&w=3000",
    category: "Seafood"
  }
];

export const TESTIMONIALS = [
  {
    id: 1,
    text: "Weeks Food Corp has been our reliable partner for years. Their commitment to quality and their incredible customer service make them stand out in the industry.",
    author: "Michael R.",
    role: "Regional Grocery Chain Manager"
  },
  {
    id: 2,
    text: "We treat each of our customers with the same respect, and Weeks treats us the same way. It's a partnership built on trust.",
    author: "Sarah J.",
    role: "Owner, Downtown Deli & Market"
  },
  {
    id: 3,
    text: "The consistency of their product lines, especially the beef and seafood, is unmatched in Michigan.",
    author: "David L.",
    role: "Executive Chef"
  }
];

export const TIMELINE = [
  { year: "1914", title: "Foundation", description: "Weeks Food Corp begins operations in Richmond, MI." },
  { year: "1950", title: "Expansion", description: "Expanded distribution network to cover Northern Ohio." },
  { year: "1985", title: "Modernization", description: "Implemented state-of-the-art cold chain logistics." },
  { year: "2010", title: "Centennial Approach", description: "Approaching 100 years of excellence." },
  { year: "Present", title: "Future Ready", description: "Serving thousands of clients with sustainable practices." }
];

export const TEAM_MEMBERS = [
  { name: "Dan Riley", title: "President of Operations", img: "https://www.weeksfood.com/assets/img/img-comp-dr.png" },
  { name: "Jamie Haslem", title: "Vice President of Sales", img: "https://www.weeksfood.com/assets/img/img-comp-jh.png" },
  { name: "Rebecca Tallent", title: "Controller", img: "https://www.weeksfood.com/assets/img/img-comp-rt.png" },
  { name: "Jamie Conlin", title: "Warehouse Manager", img: "https://www.weeksfood.com/assets/img/img-comp-jc.png" },
  { name: "Josh Braun", title: "Warehouse Manager", img: "https://www.weeksfood.com/assets/img/img-comp-jb.png" },
  { name: "Ron Hoff", title: "Sales Associate", img: "https://www.weeksfood.com/assets/img/img-comp-rh.png" },
  { name: "John Haslem", title: "Sales Associate", img: "https://www.weeksfood.com/assets/img/img-comp-johnh.png" },
  { name: "Darren Pietrykowski", title: "Sales Associate", img: "https://www.weeksfood.com/assets/img/img-comp-dp.png" },
  { name: "Tom Jirjees", title: "Sales Associate", img: "https://www.weeksfood.com/assets/img/img-comp-tj.png" },
  { name: "Andy Kocis", title: "Sales Associate", img: "https://www.weeksfood.com/assets/img/img-comp-ak.png" },
  { name: "Austin Hoff", title: "Sales Associate", img: "https://www.weeksfood.com/assets/img/img-comp-ah.png" }
];

export const BLOG_POSTS = [
  {
    id: 1,
    title: "2025 Meat Market Trends: What Retailers Need to Know",
    excerpt: "An in-depth analysis of shifting consumer preferences towards sustainable beef and organic poultry options, and how retailers can adapt their inventory to meet this growing demand.",
    date: "October 12, 2025",
    image: "https://images.unsplash.com/photo-1550989460-0adf9ea622e2?q=80&w=2787&auto=format&fit=crop"
  },
  {
    id: 2,
    title: "Optimizing Cold Chain Logistics for Seafood",
    excerpt: "Discover how we ensure maximum freshness from the ocean to your dock through advanced real-time temperature monitoring and state-of-the-art refrigerated transport solutions.",
    date: "September 28, 2025",
    image: "https://www.weeksfood.com/assets/img/img-comp-02.jpg"
  },
  {
    id: 3,
    title: "The Rise of Local Sourcing in Midwest Dining",
    excerpt: "Explore why more restaurants across Michigan and Ohio are switching to locally distributed protein sources to improve menu quality and support the regional agricultural economy.",
    date: "August 15, 2025",
    image: "https://images.unsplash.com/photo-1606787366850-de6330128bfc?q=80&w=2940&auto=format&fit=crop"
  }
];