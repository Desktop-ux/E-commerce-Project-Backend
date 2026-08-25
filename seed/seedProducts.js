require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('../models/Product');
const Category = require('../models/Category');

const categories = [
  { name: 'Electronics', slug: 'electronics', description: 'Audio, wearables and everyday tech.', image: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?q=80&w=800&auto=format&fit=crop' },
  { name: 'Fashion', slug: 'fashion', description: 'Considered pieces for every season.', image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=800&auto=format&fit=crop' },
  { name: 'Home & Living', slug: 'home-living', description: 'Objects that make a house a home.', image: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?q=80&w=800&auto=format&fit=crop' },
  { name: 'Beauty', slug: 'beauty', description: 'Skincare and grooming essentials.', image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=800&auto=format&fit=crop' },
  { name: 'Accessories', slug: 'accessories', description: 'The finishing details.', image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=800&auto=format&fit=crop' },
  { name: 'Lifestyle', slug: 'lifestyle', description: 'For the everyday ritual.', image: 'https://images.unsplash.com/photo-1517705008128-361805f42e86?q=80&w=800&auto=format&fit=crop' },
];

const products = [
  // Electronics
  { name: 'Aria Wireless Over-Ear Headphones', brand: 'Novasound', description: 'Adaptive noise cancellation with a 40-hour battery and plush memory-foam ear cushions for all-day listening.', price: 8999, discountPrice: 6999, category: 'electronics', rating: 4.7, reviewCount: 312, stock: 24, featured: true, images: ['https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=800&auto=format&fit=crop', 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?q=80&w=800&auto=format&fit=crop'] },
  { name: 'Pulse Fitness Tracker Watch', brand: 'Kinetic', description: 'Continuous heart-rate and sleep tracking in a titanium case with a seven-day battery.', price: 5499, discountPrice: null, category: 'electronics', rating: 4.4, reviewCount: 198, stock: 40, featured: true, images: ['https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=800&auto=format&fit=crop'] },
  { name: 'Halo Portable Bluetooth Speaker', brand: 'Novasound', description: 'Pocket-sized 360° sound with IPX7 water resistance, built for the outdoors.', price: 3299, discountPrice: 2799, category: 'electronics', rating: 4.5, reviewCount: 264, stock: 55, featured: false, images: ['https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?q=80&w=800&auto=format&fit=crop'] },
  { name: 'Frame 13 Ultralight Laptop Sleeve', brand: 'Casewerk', description: 'Water-resistant shell with a felt lining, sized for 13-inch laptops.', price: 1899, discountPrice: null, category: 'electronics', rating: 4.2, reviewCount: 87, stock: 62, featured: false, images: ['https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=800&auto=format&fit=crop'] },
  { name: 'Orbit Fast Wireless Charging Pad', brand: 'Kinetic', description: '15W fast charging with a non-slip surface and travel-friendly design.', price: 1499, discountPrice: 1199, category: 'electronics', rating: 4.3, reviewCount: 143, stock: 90, featured: false, images: ['https://images.unsplash.com/photo-1591290619762-c576f4bceeb9?q=80&w=800&auto=format&fit=crop'] },

  // Fashion
  { name: 'Wool-Blend Overcoat', brand: 'Ferro & Vale', description: 'A tailored, mid-length overcoat in a soft wool blend with a half-belt back.', price: 12999, discountPrice: 9999, category: 'fashion', rating: 4.8, reviewCount: 156, stock: 18, featured: true, images: ['https://images.unsplash.com/photo-1539533018447-63fcce2678e3?q=80&w=800&auto=format&fit=crop', 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=800&auto=format&fit=crop'] },
  { name: 'Organic Cotton Crewneck Sweater', brand: 'Fieldnote', description: 'A relaxed-fit crewneck knit from GOTS-certified organic cotton.', price: 3499, discountPrice: null, category: 'fashion', rating: 4.6, reviewCount: 211, stock: 70, featured: true, images: ['https://images.unsplash.com/photo-1576871337622-98d48d1cf531?q=80&w=800&auto=format&fit=crop'] },
  { name: 'Tapered Selvedge Denim Jeans', brand: 'Ferro & Vale', description: 'Rigid selvedge denim cut in a modern tapered fit, built to fade with wear.', price: 4999, discountPrice: 3999, category: 'fashion', rating: 4.5, reviewCount: 178, stock: 45, featured: false, images: ['https://images.unsplash.com/photo-1541099649105-f69ad21f3246?q=80&w=800&auto=format&fit=crop'] },
  { name: 'Linen Short-Sleeve Shirt', brand: 'Fieldnote', description: 'Breathable European linen with a relaxed collar, made for warm afternoons.', price: 2799, discountPrice: null, category: 'fashion', rating: 4.3, reviewCount: 92, stock: 58, featured: false, images: ['https://images.unsplash.com/photo-1596755094514-f87e34085b2c?q=80&w=800&auto=format&fit=crop'] },
  { name: 'Everyday Canvas Sneakers', brand: 'Rowan', description: 'Minimal low-top sneakers in heavyweight canvas with a natural rubber sole.', price: 3999, discountPrice: 2999, category: 'fashion', rating: 4.6, reviewCount: 267, stock: 80, featured: true, images: ['https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=800&auto=format&fit=crop'] },

  // Home & Living
  { name: 'Hand-Thrown Ceramic Vase', brand: 'Studio Loam', description: 'A one-of-a-kind stoneware vase, hand-thrown and finished with a matte glaze.', price: 2499, discountPrice: null, category: 'home-living', rating: 4.7, reviewCount: 64, stock: 22, featured: true, images: ['https://images.unsplash.com/photo-1578500494198-246f612d3b3d?q=80&w=800&auto=format&fit=crop'] },
  { name: 'Weighted Linen Throw Blanket', brand: 'Fieldhouse', description: 'A heavyweight linen-cotton throw for the sofa or the end of the bed.', price: 3299, discountPrice: 2699, category: 'home-living', rating: 4.5, reviewCount: 118, stock: 34, featured: false, images: ['https://images.unsplash.com/photo-1580301762395-83c4570a7b6c?q=80&w=800&auto=format&fit=crop'] },
  { name: 'Oak Dinner Candlesticks, Set of 2', brand: 'Studio Loam', description: 'Solid oak candlesticks turned on a lathe, sold as a matching pair.', price: 1799, discountPrice: null, category: 'home-living', rating: 4.4, reviewCount: 51, stock: 40, featured: false, images: ['https://images.unsplash.com/photo-1602872030219-ad2b9a54315c?q=80&w=800&auto=format&fit=crop'] },
  { name: 'Cast Iron Pour-Over Kettle', brand: 'Fieldhouse', description: 'A gooseneck pour-over kettle in enameled cast iron for slow mornings.', price: 4499, discountPrice: 3799, category: 'home-living', rating: 4.6, reviewCount: 96, stock: 26, featured: true, images: ['https://images.unsplash.com/photo-1544787219-7f47ccb76574?q=80&w=800&auto=format&fit=crop'] },
  { name: 'Sculptural Table Lamp', brand: 'Studio Loam', description: 'A soft-glow table lamp with a hand-finished plaster base.', price: 5999, discountPrice: null, category: 'home-living', rating: 4.5, reviewCount: 73, stock: 19, featured: false, images: ['https://images.unsplash.com/photo-1507473885765-e6ed057f782c?q=80&w=800&auto=format&fit=crop'] },

  // Beauty
  { name: 'Vitamin C Brightening Serum', brand: 'Meridian', description: 'A stabilized 15% vitamin C serum that targets dullness and uneven tone.', price: 1999, discountPrice: 1599, category: 'beauty', rating: 4.6, reviewCount: 341, stock: 100, featured: true, images: ['https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=800&auto=format&fit=crop'] },
  { name: 'Mineral SPF 50 Daily Sunscreen', brand: 'Meridian', description: 'A lightweight, non-greasy mineral sunscreen for daily wear under makeup.', price: 1499, discountPrice: null, category: 'beauty', rating: 4.7, reviewCount: 289, stock: 120, featured: true, images: ['https://images.unsplash.com/photo-1556228720-195a672e8a03?q=80&w=800&auto=format&fit=crop'] },
  { name: 'Sandalwood Grooming Balm', brand: 'Northfield', description: 'A multi-use balm for beard, skin and cuticles with a warm sandalwood scent.', price: 1299, discountPrice: 999, category: 'beauty', rating: 4.3, reviewCount: 87, stock: 65, featured: false, images: ['https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?q=80&w=800&auto=format&fit=crop'] },
  { name: 'Charcoal Detox Clay Mask', brand: 'Meridian', description: 'A deep-cleansing clay mask with activated charcoal and kaolin.', price: 1699, discountPrice: null, category: 'beauty', rating: 4.4, reviewCount: 132, stock: 74, featured: false, images: ['https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?q=80&w=800&auto=format&fit=crop'] },

  // Accessories
  { name: 'Full-Grain Leather Weekender Bag', brand: 'Ferro & Vale', description: 'A hand-stitched weekender in vegetable-tanned leather that ages beautifully.', price: 9999, discountPrice: 7999, category: 'accessories', rating: 4.8, reviewCount: 174, stock: 15, featured: true, images: ['https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=800&auto=format&fit=crop'] },
  { name: 'Minimalist Bifold Wallet', brand: 'Rowan', description: 'A slim bifold wallet in full-grain leather with six card slots.', price: 1999, discountPrice: null, category: 'accessories', rating: 4.5, reviewCount: 203, stock: 88, featured: false, images: ['https://images.unsplash.com/photo-1627123424574-724758594e93?q=80&w=800&auto=format&fit=crop'] },
  { name: 'Polarized Aviator Sunglasses', brand: 'Northfield', description: 'Classic aviator sunglasses with polarized lenses and a titanium frame.', price: 2999, discountPrice: 2299, category: 'accessories', rating: 4.4, reviewCount: 156, stock: 50, featured: true, images: ['https://images.unsplash.com/photo-1572635196237-14b3f281503f?q=80&w=800&auto=format&fit=crop'] },
  { name: 'Woven Canvas Belt', brand: 'Rowan', description: 'An adjustable woven canvas belt with a matte brass buckle.', price: 1199, discountPrice: null, category: 'accessories', rating: 4.2, reviewCount: 68, stock: 95, featured: false, images: ['https://images.unsplash.com/photo-1624222247344-550fb60583dc?q=80&w=800&auto=format&fit=crop'] },

  // Lifestyle
  { name: 'Insulated Steel Water Bottle', brand: 'Fieldhouse', description: 'Double-wall insulated steel that keeps drinks cold for 24 hours.', price: 1599, discountPrice: 1299, category: 'lifestyle', rating: 4.6, reviewCount: 298, stock: 130, featured: true, images: ['https://images.unsplash.com/photo-1602143407151-7111542de6e8?q=80&w=800&auto=format&fit=crop'] },
  { name: 'Recycled Canvas Tote Bag', brand: 'Fieldnote', description: 'A durable everyday tote made from recycled cotton canvas.', price: 999, discountPrice: null, category: 'lifestyle', rating: 4.3, reviewCount: 121, stock: 150, featured: false, images: ['https://images.unsplash.com/photo-1591561954557-26941169b49e?q=80&w=800&auto=format&fit=crop'] },
  { name: 'Foldable Travel Yoga Mat', brand: 'Kinetic', description: 'A lightweight, foldable mat with natural rubber grip for travel and studio.', price: 2299, discountPrice: 1899, category: 'lifestyle', rating: 4.5, reviewCount: 104, stock: 60, featured: false, images: ['https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?q=80&w=800&auto=format&fit=crop'] },
  { name: 'Hardcover Dot-Grid Journal', brand: 'Fieldnote', description: 'A 192-page dot-grid journal with a linen hardcover and ribbon marker.', price: 899, discountPrice: null, category: 'lifestyle', rating: 4.7, reviewCount: 187, stock: 200, featured: true, images: ['https://images.unsplash.com/photo-1531346878377-a5be20888e57?q=80&w=800&auto=format&fit=crop'] },
];

function slugify(name) {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}

async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB for seeding...');

    await Category.deleteMany();
    await Product.deleteMany();

    await Category.insertMany(categories);
    console.log(`Seeded ${categories.length} categories`);

    const productsWithSlugs = products.map((p) => ({ ...p, slug: slugify(`${p.name}-${p.brand}`) }));
    await Product.insertMany(productsWithSlugs);
    console.log(`Seeded ${productsWithSlugs.length} products`);

    console.log('Seed complete.');
    process.exit(0);
  } catch (error) {
    console.error('Seed failed:', error);
    process.exit(1);
  }
}

seed();
