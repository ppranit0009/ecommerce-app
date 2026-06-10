const mongoose = require('mongoose');
const Product = require('./models/Product');
const User = require('./models/User');
const connectDB = require('./config/db');

const sampleProducts = [
  {
    name: 'Wireless Bluetooth Headphones',
    description: 'Premium wireless headphones with active noise cancellation, 30-hour battery life, and crystal clear sound quality.',
    price: 129.99,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&auto=format&fit=crop&q=60',
    category: 'electronics',
    brand: 'AudioTech',
    stock: 50,
    rating: 4.5,
    numReviews: 128,
    featured: true
  },
  {
    name: 'Smart Fitness Watch',
    description: 'Track your health and fitness with this advanced smartwatch featuring heart rate monitoring, GPS, and 7-day battery life.',
    price: 199.99,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&auto=format&fit=crop&q=60',
    category: 'electronics',
    brand: 'FitTech',
    stock: 35,
    rating: 4.3,
    numReviews: 89,
    featured: true
  },
  {
    name: 'Organic Cotton T-Shirt',
    description: 'Comfortable and sustainable organic cotton t-shirt available in multiple colors. Soft, breathable, and eco-friendly.',
    price: 29.99,
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&auto=format&fit=crop&q=60',
    category: 'clothing',
    brand: 'EcoWear',
    stock: 100,
    rating: 4.6,
    numReviews: 234,
    featured: false
  },
  {
    name: 'Leather Crossbody Bag',
    description: 'Elegant genuine leather crossbody bag with adjustable strap and multiple compartments. Perfect for everyday use.',
    price: 79.99,
    image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=500&auto=format&fit=crop&q=60',
    category: 'clothing',
    brand: 'LeatherCraft',
    stock: 25,
    rating: 4.7,
    numReviews: 156,
    featured: true
  },
  {
    name: 'Modern Desk Lamp',
    description: 'LED desk lamp with adjustable brightness and color temperature. USB charging port included.',
    price: 45.99,
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=500&auto=format&fit=crop&q=60',
    category: 'home',
    brand: 'HomeLight',
    stock: 60,
    rating: 4.4,
    numReviews: 78,
    featured: false
  },
  {
    name: 'Ceramic Coffee Mug Set',
    description: 'Set of 4 handcrafted ceramic coffee mugs. Microwave and dishwasher safe.',
    price: 34.99,
    image: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=500&auto=format&fit=crop&q=60',
    category: 'home',
    brand: 'CeramicArt',
    stock: 40,
    rating: 4.8,
    numReviews: 312,
    featured: true
  },
  {
    name: 'Yoga Mat Premium',
    description: 'Non-slip eco-friendly yoga mat with alignment lines. 6mm thick for optimal cushioning.',
    price: 39.99,
    image: 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=500&auto=format&fit=crop&q=60',
    category: 'sports',
    brand: 'YogaLife',
    stock: 80,
    rating: 4.5,
    numReviews: 167,
    featured: false
  },
  {
    name: 'Resistance Bands Set',
    description: 'Complete set of 5 resistance bands with different strength levels. Includes door anchor and carrying bag.',
    price: 24.99,
    image: 'https://images.unsplash.com/photo-1598289431512-b97b0917affc?w=500&auto=format&fit=crop&q=60',
    category: 'sports',
    brand: 'FitGear',
    stock: 150,
    rating: 4.2,
    numReviews: 445,
    featured: false
  },
  {
    name: 'Programming Book Bundle',
    description: 'Collection of 3 bestselling programming books covering JavaScript, React, and Node.js.',
    price: 59.99,
    image: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=500&auto=format&fit=crop&q=60',
    category: 'books',
    brand: 'TechBooks',
    stock: 30,
    rating: 4.9,
    numReviews: 67,
    featured: true
  },
  {
    name: 'Science Fiction Novel',
    description: 'Award-winning sci-fi novel exploring themes of artificial intelligence and humanity.',
    price: 14.99,
    image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=500&auto=format&fit=crop&q=60',
    category: 'books',
    brand: 'GalaxyPress',
    stock: 200,
    rating: 4.6,
    numReviews: 892,
    featured: false
  },
  {
    name: 'Educational Building Blocks',
    description: '100-piece colorful building block set for children ages 3+. Develops creativity and motor skills.',
    price: 29.99,
    image: 'https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=500&auto=format&fit=crop&q=60',
    category: 'toys',
    brand: 'PlayLearn',
    stock: 75,
    rating: 4.7,
    numReviews: 234,
    featured: true
  },
  {
    name: 'Remote Control Car',
    description: 'High-speed RC car with 2.4GHz remote control. Rechargeable battery with 30 minutes playtime.',
    price: 49.99,
    image: 'https://images.unsplash.com/photo-1594787318286-3d835c1d207f?w=500&auto=format&fit=crop&q=60',
    category: 'toys',
    brand: 'SpeedRacer',
    stock: 45,
    rating: 4.4,
    numReviews: 123,
    featured: false
  },
  {
    name: '4K Webcam',
    description: 'Ultra HD 4K webcam with built-in microphone and auto-focus. Perfect for video conferencing and streaming.',
    price: 89.99,
    image: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=500&auto=format&fit=crop&q=60',
    category: 'electronics',
    brand: 'CamTech',
    stock: 55,
    rating: 4.3,
    numReviews: 201,
    featured: false
  },
  {
    name: 'Portable Power Bank',
    description: '20000mAh high-capacity power bank with fast charging support. Can charge your phone 5-7 times.',
    price: 39.99,
    image: 'https://images.unsplash.com/photo-1609592424303-4186c804f052?w=500&auto=format&fit=crop&q=60',
    category: 'electronics',
    brand: 'PowerMax',
    stock: 120,
    rating: 4.5,
    numReviews: 567,
    featured: true
  },
  {
    name: 'Denim Jacket',
    description: 'Classic denim jacket with modern fit. Made from high-quality cotton denim.',
    price: 69.99,
    image: 'https://images.unsplash.com/photo-1523205771623-e0faa4d2813d?w=500&auto=format&fit=crop&q=60',
    category: 'clothing',
    brand: 'DenimCo',
    stock: 40,
    rating: 4.2,
    numReviews: 89,
    featured: false
  },
  {
    name: 'Running Shoes',
    description: 'Lightweight running shoes with breathable mesh upper and cushioned sole for maximum comfort.',
    price: 89.99,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&auto=format&fit=crop&q=60',
    category: 'sports',
    brand: 'RunFast',
    stock: 65,
    rating: 4.6,
    numReviews: 334,
    featured: true
  },
  {
    name: 'Indoor Plant Set',
    description: 'Set of 3 low-maintenance indoor plants with decorative pots. Perfect for home or office.',
    price: 44.99,
    image: 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=500&auto=format&fit=crop&q=60',
    category: 'home',
    brand: 'GreenLife',
    stock: 35,
    rating: 4.8,
    numReviews: 156,
    featured: false
  },
  {
    name: 'Chef Knife Set',
    description: 'Professional 5-piece chef knife set with wooden block. High-carbon stainless steel blades.',
    price: 99.99,
    image: 'https://images.unsplash.com/photo-1593618998160-e34014e67546?w=500&auto=format&fit=crop&q=60',
    category: 'home',
    brand: 'ChefMaster',
    stock: 25,
    rating: 4.7,
    numReviews: 78,
    featured: true
  }
];

const seedData = async () => {
  try {
    // Connect to database
    await connectDB();

    // Clear existing data
    await Product.deleteMany();
    console.log('Products cleared');

    // Insert sample products
    await Product.insertMany(sampleProducts);
    console.log(`${sampleProducts.length} products inserted`);

    // Check if admin exists
    const adminExists = await User.findOne({ email: 'admin@example.com' });
    
    if (!adminExists) {
      const adminUser = new User({
        name: 'Admin User',
        email: 'admin@example.com',
        password: 'admin123',
        isAdmin: true
      });
      await adminUser.save();
      console.log('Admin user created: admin@example.com / admin123');
    }

    console.log('Seeding completed successfully!');
    process.exit();
  } catch (error) {
    console.error('Seeding error:', error);
    process.exit(1);
  }
};

seedData();
