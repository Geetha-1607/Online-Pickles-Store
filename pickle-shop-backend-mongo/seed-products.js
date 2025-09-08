import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Product from './models/Product.js';

dotenv.config();
(async ()=>{
  await mongoose.connect(process.env.MONGO_URI, { dbName: 'pickle_shop' });
  const sample = [
    { name: 'Mango Pickle - Spicy', description: 'Traditional spicy mango pickle, 500g', price: 199, category: 'mango', image: 'https://via.placeholder.com/400x300' },
    { name: 'Lemon Pickle - Tangy', description: 'Fresh lemon pickle, 300g', price: 149, category: 'lemon', image: 'https://via.placeholder.com/400x300' },
    { name: 'Mixed Veg Pickle', description: 'Assorted mixed vegetables, 400g', price: 179, category: 'mixed', image: 'https://via.placeholder.com/400x300' },
    { name: 'Garlic Pickle', description: 'Garlic pickle in mustard oil, 250g', price: 129, category: 'garlic', image: 'https://via.placeholder.com/400x300' }
  ];
  await Product.deleteMany({});
  await Product.insertMany(sample);
  console.log('seeded');
  process.exit(0);
})();
