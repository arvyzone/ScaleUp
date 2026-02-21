import express from 'express';
import bodyParser from 'body-parser';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import Stripe from 'stripe';
import Razorpay from 'razorpay';
import fs from 'fs';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;
const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, '../public')));

// Mock Database (In-Memory)
const products = [
  { id: 'p1', name: 'Badminton Racket Pro', category: 'Badminton', price: 4500, salePrice: 3999, image: 'https://picsum.photos/seed/badminton/300/300', description: 'Professional grade racket for advanced players.' },
  { id: 'p2', name: 'Swimming Goggles', category: 'Swimming', price: 1200, salePrice: 999, image: 'https://picsum.photos/seed/swim/300/300', description: 'Anti-fog, UV protection goggles.' },
  { id: 'p3', name: 'Tennis Balls (Pack of 3)', category: 'Tennis', price: 800, salePrice: null, image: 'https://picsum.photos/seed/tennis/300/300', description: 'High durability tennis balls.' },
  { id: 'p4', name: 'Cricket Bat (English Willow)', category: 'Cricket', price: 15000, salePrice: 12500, image: 'https://picsum.photos/seed/cricket/300/300', description: 'Premium English Willow bat.' },
  { id: 'p5', name: 'Badminton Shuttlecocks', category: 'Badminton', price: 1500, salePrice: null, image: 'https://picsum.photos/seed/shuttle/300/300', description: 'Feather shuttlecocks for tournament play.' },
  { id: 'p6', name: 'Swim Cap', category: 'Swimming', price: 500, salePrice: null, image: 'https://picsum.photos/seed/cap/300/300', description: 'Silicone swim cap for comfort.' },
  { id: 'p7', name: 'Tennis Racket', category: 'Tennis', price: 8000, salePrice: 7500, image: 'https://picsum.photos/seed/racket/300/300', description: 'Lightweight racket for beginners.' },
  { id: 'p8', name: 'Cricket Ball (Leather)', category: 'Cricket', price: 600, salePrice: null, image: 'https://picsum.photos/seed/ball/300/300', description: 'Red leather cricket ball.' },
  { id: 'p9', name: 'Sports Water Bottle', category: 'All', price: 800, salePrice: 500, image: 'https://picsum.photos/seed/bottle/300/300', description: 'Insulated water bottle.' },
  { id: 'p10', name: 'Gym Bag', category: 'All', price: 2500, salePrice: 1999, image: 'https://picsum.photos/seed/bag/300/300', description: 'Spacious gym bag with shoe compartment.' }
];

let orders = [];

// Initialize Payment Gateways
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || 'sk_test_placeholder');
const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID || 'rzp_test_placeholder',
  key_secret: process.env.RAZORPAY_KEY_SECRET || 'rzp_secret_placeholder'
});

// API Routes

// GET /api/products
app.get('/api/products', (req, res) => {
  res.json(products);
});

// POST /api/create-stripe-session
app.post('/api/create-stripe-session', async (req, res) => {
  const { items, customerEmail } = req.body;
  
  try {
    const lineItems = items.map(item => {
      const product = products.find(p => p.id === item.productId);
      return {
        price_data: {
          currency: 'sgd',
          product_data: {
            name: product.name,
            images: [product.image],
          },
          unit_amount: (product.salePrice || product.price) * 100, // Stripe expects cents
        },
        quantity: item.quantity,
      };
    });

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: lineItems,
      mode: 'payment',
      success_url: `${process.env.APP_URL}/programs/sports-performance.html?success=true`,
      cancel_url: `${process.env.APP_URL}/programs/sports-performance.html?canceled=true`,
      customer_email: customerEmail,
    });

    res.json({ url: session.url });
  } catch (error) {
    console.error('Stripe Error:', error);
    res.status(500).json({ error: 'Failed to create Stripe session' });
  }
});

// POST /api/create-razorpay-order
app.post('/api/create-razorpay-order', async (req, res) => {
  const { items, customer } = req.body;

  try {
    let totalAmount = 0;
    items.forEach(item => {
      const product = products.find(p => p.id === item.productId);
      if (product) {
        totalAmount += (product.salePrice || product.price) * item.quantity;
      }
    });

    // Razorpay expects amount in paise (INR * 100)
    // Assuming price in DB is in cents/paise or base unit. 
    // Let's assume price is in base unit (e.g. Rupees/Dollars) and convert to smallest unit.
    // For this example, let's assume price is in INR.
    const amountInPaise = totalAmount * 100;

    const options = {
      amount: amountInPaise,
      currency: "INR",
      receipt: `order_rcptid_${Date.now()}`
    };

    const order = await razorpay.orders.create(options);
    res.json(order);
  } catch (error) {
    console.error('Razorpay Error:', error);
    res.status(500).json({ error: 'Failed to create Razorpay order' });
  }
});

// Webhooks (Stubs)
app.post('/webhook/stripe', express.raw({type: 'application/json'}), (req, res) => {
  const sig = req.headers['stripe-signature'];
  // Verify signature logic here
  console.log('Stripe Webhook Received');
  res.json({received: true});
});

app.post('/webhook/razorpay', (req, res) => {
  // Verify signature logic here
  console.log('Razorpay Webhook Received');
  res.json({status: 'ok'});
});

// Serve HTML pages for specific routes if needed, or let express.static handle it.
// Since we are using static HTML files, express.static handles most.
// But for clean URLs or specific routing, we can add:

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '../public/index.html'));
});

// Start Server
app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server running on port ${PORT}`);
});
