require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');
const Product = require('./models/Product');
const Order = require('./models/Order');

const sampleUsers = [
  {
    name: 'Admin User',
    email: 'admin@apparelartisan.com',
    password: 'admin123',
    role: 'admin',
  },
  {
    name: 'Jane Smith',
    email: 'jane@example.com',
    password: 'password123',
    role: 'user',
  },
  {
    name: 'Alex Rivera',
    email: 'alex@example.com',
    password: 'password123',
    role: 'user',
  },
];

const sampleProducts = [
  {
    name: 'Vintage Band Tee',
    description: 'Soft cotton blend tee with retro-inspired print by independent artist Mika Torres. Features a washed-out vintage aesthetic with a comfortable relaxed fit. Perfect for casual outings or layering under jackets.',
    price: 29.99,
    countInStock: 45,
    imageUrl: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600',
    category: 'T-Shirts',
    brand: 'Apparel Artisan',
    sizes: ['S', 'M', 'L', 'XL'],
  },
  {
    name: 'Abstract Graphic Hoodie',
    description: 'Premium heavyweight hoodie featuring bold abstract art by designer Kai Nakamura. Brushed fleece interior for warmth, kangaroo pocket, and ribbed cuffs. A statement piece for cooler days.',
    price: 59.99,
    countInStock: 30,
    imageUrl: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=600',
    category: 'Hoodies',
    brand: 'Apparel Artisan',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
  },
  {
    name: 'Minimalist Line Art Tee',
    description: 'Clean and modern tee with delicate line art illustration by Soleil Park. Made from 100% organic cotton with a semi-fitted silhouette. Understated elegance for the design-conscious.',
    price: 34.99,
    countInStock: 60,
    imageUrl: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=600',
    category: 'T-Shirts',
    brand: 'Apparel Artisan',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
  },
  {
    name: 'Urban Skyline Cap',
    description: 'Structured dad cap with embroidered cityscape design by local artist Dev Patel. Adjustable strap back and pre-curved brim. Adds an artistic edge to any outfit.',
    price: 24.99,
    countInStock: 80,
    imageUrl: 'https://images.unsplash.com/photo-1588850561407-ed78c334e67a?w=600',
    category: 'Accessories',
    brand: 'Apparel Artisan',
    sizes: ['One Size'],
  },
  {
    name: 'Watercolor Floral Hoodie',
    description: 'Luxurious pullover hoodie adorned with delicate watercolor florals by artist Lena Chen. Double-layered hood, soft-touch fabric, and side-seam pockets. Where art meets comfort.',
    price: 64.99,
    countInStock: 25,
    imageUrl: 'https://images.unsplash.com/photo-1578768079470-0a4f6bf1b6d0?w=600',
    category: 'Hoodies',
    brand: 'Apparel Artisan',
    sizes: ['S', 'M', 'L', 'XL'],
  },
  {
    name: 'Geometric Pattern Tee',
    description: 'Eye-catching geometric print tee crafted by designer Rami el-Haj. Breathable poly-cotton blend with moisture-wicking properties. Stands out in any crowd.',
    price: 32.99,
    countInStock: 50,
    imageUrl: 'https://images.unsplash.com/photo-1562157873-818bc0726f68?w=600',
    category: 'T-Shirts',
    brand: 'Apparel Artisan',
    sizes: ['S', 'M', 'L', 'XL'],
  },
  {
    name: 'Retro Wave Bucket Hat',
    description: 'Throwback bucket hat with synthwave-inspired artwork by illustrator Zara Kovac. Reversible design — solid color on one side, full print on the other. Festival-ready.',
    price: 22.99,
    countInStock: 70,
    imageUrl: 'https://images.unsplash.com/photo-1572307480813-ceb0e59d8325?w=600',
    category: 'Accessories',
    brand: 'Apparel Artisan',
    sizes: ['One Size'],
  },
  {
    name: 'Calligraphy Script Hoodie',
    description: 'Elegant hoodie featuring flowing calligraphy by artist Yuki Sato. Premium French terry fabric with a modern oversized fit. Perfect blend of street style and fine art.',
    price: 54.99,
    countInStock: 35,
    imageUrl: 'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=600',
    category: 'Hoodies',
    brand: 'Apparel Artisan',
    sizes: ['M', 'L', 'XL', 'XXL'],
  },
  {
    name: 'Nature Botanical Tee',
    description: 'Hand-drawn botanical illustration tee by artist Clara Voss. Soft ring-spun cotton with a classic crew neck. Inspired by wildflower meadows and garden studies.',
    price: 27.99,
    countInStock: 55,
    imageUrl: 'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=600',
    category: 'T-Shirts',
    brand: 'Apparel Artisan',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
  },
  {
    name: 'Pop Art Expression Tee',
    description: 'Bold pop art design by artist Marco Diaz. Vibrant colors on a comfortable unisex tee. Turn heads with this wearable art piece inspired by comics and contemporary culture.',
    price: 31.99,
    countInStock: 40,
    imageUrl: 'https://images.unsplash.com/photo-1529374255404-311a2a4f1fd9?w=600',
    category: 'T-Shirts',
    brand: 'Apparel Artisan',
    sizes: ['S', 'M', 'L', 'XL'],
  },
  {
    name: 'Midnight Gradient Hoodie',
    description: 'Striking gradient hoodie transitioning from deep navy to twilight purple by designer Ava Long. Heavyweight fleece with hidden zip pocket. A masterpiece for night owls.',
    price: 69.99,
    countInStock: 20,
    imageUrl: 'https://images.unsplash.com/photo-1509942774463-acf339cf87d5?w=600',
    category: 'Hoodies',
    brand: 'Apparel Artisan',
    sizes: ['S', 'M', 'L', 'XL'],
  },
  {
    name: 'Embroidered Canvas Tote',
    description: 'Sturdy canvas tote bag with custom embroidered artwork by textile artist Priya Shah. Reinforced handles and inner pocket. Carry your essentials with artistic flair.',
    price: 19.99,
    countInStock: 100,
    imageUrl: 'https://images.unsplash.com/photo-1544816155-12df9643f363?w=600',
    category: 'Accessories',
    brand: 'Apparel Artisan',
    sizes: ['One Size'],
  },
];

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    // Clear existing data
    await User.deleteMany({});
    await Product.deleteMany({});
    await Order.deleteMany({});
    console.log('Cleared existing data.');

    // Insert users
    const createdUsers = await User.create(sampleUsers);
    console.log(`Inserted ${createdUsers.length} users.`);

    // Insert products
    const createdProducts = await Product.insertMany(sampleProducts);
    console.log(`Inserted ${createdProducts.length} products.`);

    // Create sample orders
    const sampleOrders = [
      {
        user: createdUsers[1]._id,
        totalAmount: 89.98,
        status: 'Delivered',
        shippingAddress: {
          street: '123 Main St',
          city: 'San Francisco',
          state: 'CA',
          zipCode: '94105',
          country: 'US',
        },
        items: [
          {
            product: createdProducts[0]._id,
            name: createdProducts[0].name,
            quantity: 2,
            priceAtPurchase: createdProducts[0].price,
            image: createdProducts[0].imageUrl,
          },
          {
            product: createdProducts[3]._id,
            name: createdProducts[3].name,
            quantity: 1,
            priceAtPurchase: createdProducts[3].price,
            image: createdProducts[3].imageUrl,
          },
        ],
      },
      {
        user: createdUsers[1]._id,
        totalAmount: 64.99,
        status: 'Shipped',
        shippingAddress: {
          street: '123 Main St',
          city: 'San Francisco',
          state: 'CA',
          zipCode: '94105',
          country: 'US',
        },
        items: [
          {
            product: createdProducts[4]._id,
            name: createdProducts[4].name,
            quantity: 1,
            priceAtPurchase: createdProducts[4].price,
            image: createdProducts[4].imageUrl,
          },
        ],
      },
      {
        user: createdUsers[2]._id,
        totalAmount: 119.98,
        status: 'Processing',
        shippingAddress: {
          street: '456 Oak Ave',
          city: 'Portland',
          state: 'OR',
          zipCode: '97201',
          country: 'US',
        },
        items: [
          {
            product: createdProducts[1]._id,
            name: createdProducts[1].name,
            quantity: 2,
            priceAtPurchase: createdProducts[1].price,
            image: createdProducts[1].imageUrl,
          },
        ],
      },
    ];

    await Order.insertMany(sampleOrders);
    console.log(`Inserted ${sampleOrders.length} orders.`);

    console.log('\nDatabase seeded successfully!');
    console.log('\nTest Credentials:');
    console.log('Admin: admin@apparelartisan.com / admin123');
    console.log('User:  jane@example.com / password123');
    console.log('User:  alex@example.com / password123');

  } catch (error) {
    console.error('Error seeding database:', error);
  } finally {
    mongoose.disconnect();
    console.log('\nDisconnected from MongoDB');
  }
};

seedDatabase();
