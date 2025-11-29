require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('./models/Product');
const connectDB = require('./config/db');

const products = [
  {
    name: 'Classic White T-Shirt',
    description: 'Soft cotton white tee for everyday wear.',
    price: 499,
    image: 'https://picsum.photos/seed/tee1/400/400',
    category: 'Men',
    sizes: ['S', 'M', 'L', 'XL'],
    stock: 50
  },
  {
    name: 'Blue Denim Jeans',
    description: 'Slim fit blue denims.',
    price: 1299,
    image: 'https://picsum.photos/seed/jeans1/400/400',
    category: 'Men',
    sizes: ['30', '32', '34', '36'],
    stock: 40
  },
  {
    name: 'Red Hoodie',
    description: 'Warm fleece hoodie with kangaroo pocket.',
    price: 1499,
    image: 'https://picsum.photos/seed/hoodie1/400/400',
    category: 'Unisex',
    sizes: ['S', 'M', 'L'],
    stock: 30
  },
  {
    name: 'Black Leather Jacket',
    description: 'Faux leather biker jacket.',
    price: 2499,
    image: 'https://picsum.photos/seed/jacket1/400/400',
    category: 'Men',
    sizes: ['M', 'L', 'XL'],
    stock: 20
  },
  {
    name: 'Summer Floral Dress',
    description: 'Knee-length floral dress.',
    price: 1599,
    image: 'https://picsum.photos/seed/dress1/400/400',
    category: 'Women',
    sizes: ['S', 'M', 'L'],
    stock: 35
  },
  {
    name: 'Black Skinny Jeans',
    description: 'Stretchable skinny jeans.',
    price: 1399,
    image: 'https://picsum.photos/seed/jeans2/400/400',
    category: 'Women',
    sizes: ['28', '30', '32'],
    stock: 30
  },
  {
    name: 'Oversized Graphic Tee',
    description: 'Trendy oversized t-shirt with print.',
    price: 799,
    image: 'https://picsum.photos/seed/tee2/400/400',
    category: 'Unisex',
    sizes: ['M', 'L', 'XL'],
    stock: 60
  },
  {
    name: 'Grey Joggers',
    description: 'Comfortable joggers with drawstring.',
    price: 999,
    image: 'https://picsum.photos/seed/joggers1/400/400',
    category: 'Unisex',
    sizes: ['S', 'M', 'L', 'XL'],
    stock: 45
  },
  {
    name: 'Checked Shirt',
    description: 'Button-up cotton checked shirt.',
    price: 1099,
    image: 'https://picsum.photos/seed/shirt1/400/400',
    category: 'Men',
    sizes: ['M', 'L', 'XL'],
    stock: 30
  },
  {
    name: 'High-Waist Skirt',
    description: 'A-line high waist skirt.',
    price: 1199,
    image: 'https://picsum.photos/seed/skirt1/400/400',
    category: 'Women',
    sizes: ['S', 'M', 'L'],
    stock: 25
  },
  {
    name: 'Basic Black T-Shirt',
    description: 'Classic black cotton tee.',
    price: 499,
    image: 'https://picsum.photos/seed/tee3/400/400',
    category: 'Men',
    sizes: ['S', 'M', 'L', 'XL'],
    stock: 50
  },
  {
    name: 'White Sneakers',
    description: 'Minimal white sneakers.',
    price: 1999,
    image: 'https://picsum.photos/seed/shoes1/400/400',
    category: 'Unisex',
    sizes: ['7', '8', '9', '10'],
    stock: 40
  },
  {
    name: 'Sports Leggings',
    description: 'High-stretch leggings for workout.',
    price: 899,
    image: 'https://picsum.photos/seed/leggings1/400/400',
    category: 'Women',
    sizes: ['S', 'M', 'L'],
    stock: 35
  },
  {
    name: 'Puffer Jacket',
    description: 'Quilted puffer jacket for winters.',
    price: 2799,
    image: 'https://picsum.photos/seed/jacket2/400/400',
    category: 'Unisex',
    sizes: ['M', 'L', 'XL'],
    stock: 15
  },
  {
    name: 'Striped Polo Shirt',
    description: 'Casual striped polo t-shirt.',
    price: 999,
    image: 'https://picsum.photos/seed/tee4/400/400',
    category: 'Men',
    sizes: ['M', 'L', 'XL'],
    stock: 30
  },
  {
    name: 'Denim Jacket',
    description: 'Classic blue denim jacket.',
    price: 2099,
    image: 'https://picsum.photos/seed/jacket3/400/400',
    category: 'Unisex',
    sizes: ['S', 'M', 'L'],
    stock: 20
  },
  {
    name: 'Formal Trousers',
    description: 'Slim fit formal pants.',
    price: 1499,
    image: 'https://picsum.photos/seed/trousers1/400/400',
    category: 'Men',
    sizes: ['30', '32', '34', '36'],
    stock: 25
  },
  {
    name: 'Cotton Kurti',
    description: 'Printed cotton kurti for daily wear.',
    price: 899,
    image: 'https://picsum.photos/seed/kurti1/400/400',
    category: 'Women',
    sizes: ['S', 'M', 'L', 'XL'],
    stock: 40
  },
  {
    name: 'Track Shorts',
    description: 'Lightweight shorts for running.',
    price: 699,
    image: 'https://picsum.photos/seed/shorts1/400/400',
    category: 'Unisex',
    sizes: ['S', 'M', 'L'],
    stock: 50
  },
  {
    name: 'Winter Beanie',
    description: 'Knitted wool beanie.',
    price: 399,
    image: 'https://picsum.photos/seed/beanie1/400/400',
    category: 'Accessories',
    sizes: ['Free'],
    stock: 60
  }
];

const seed = async () => {
  try {
    await connectDB();
    await Product.deleteMany({});
    await Product.insertMany(products);
    console.log('Products seeded');
  } catch (err) {
    console.error(err);
  } finally {
    mongoose.connection.close();
  }
};

seed();
