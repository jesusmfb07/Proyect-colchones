// src/seed.js
require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('./models/product');

const products = [
  // RESORTES PARAISO
  {
    brand: "RESORTES PARAISO",
    model: "EDEN 3-Año marco sellado",
    category: "resortes",
    prices: [
      { sizeLabel: "1.5PLZ", price: 250 },
      { sizeLabel: "2.0PLZ", price: 310 }
    ]
  },
  {
    brand: "RESORTES PARAISO",
    model: "CONSUL plus - Marco Sellado",
    category: "resortes",
    prices: [
      { sizeLabel: "1.5PLZ", price: 230 },
      { sizeLabel: "2.0PLZ", price: 290 }
    ]
  },
  {
    brand: "RESORTES PARAISO",
    model: "MEDALLON",
    category: "resortes",
    prices: [
      { sizeLabel: "1.5PLZ", price: 340 },
      { sizeLabel: "2.0PLZ", price: 410 }
    ]
  },
  {
    brand: "RESORTES PARAISO",
    model: "MAJESTAD",
    category: "resortes",
    prices: [
      { sizeLabel: "1.5PLZ", price: 380 },
      { sizeLabel: "2.0PLZ", price: 460 }
    ]
  },
  {
    brand: "RESORTES PARAISO",
    model: "SUPER STAR",
    category: "resortes",
    prices: [
      { sizeLabel: "2.0PLZ", price: 490 }
    ]
  },
  {
    brand: "RESORTES PARAISO",
    model: "POCKET STAR",
    category: "resortes",
    prices: [
      { sizeLabel: "2.0PLZ", price: 570 }
    ]
  },
  {
    brand: "RESORTES PARAISO",
    model: "ROYAL PRINCE",
    category: "resortes",
    prices: [
      { sizeLabel: "1.5PLZ", price: 590 },
      { sizeLabel: "2.0PLZ", price: 750 }
    ]
  },
  {
    brand: "RESORTES PARAISO",
    model: "ROYAL dynasti - cloud",
    category: "resortes",
    prices: [
      { sizeLabel: "2.0PLZ", price: 1000 }
    ]
  },
  {
    brand: "TARIMA",
    model: "TARIMA standard",
    category: "accesorios",
    prices: [
      { sizeLabel: "TARIMA", price: 350 },
      { sizeLabel: "TARIMA 2", price: 400 }
    ]
  },
  // ZEBRA series
  {
    brand: "ZEBRA 16",
    model: "ZEBRA 16 - various heights",
    category: "espuma",
    prices: [
      { sizeLabel: "1PLZ 7\"", price: 130 },
      { sizeLabel: "1.5PLZ 6\"", price: 135 },
      { sizeLabel: "2.0PLZ 6\"", price: 140 }
    ]
  },
  {
    brand: "ZEBRA 18",
    model: "ZEBRA 18 - various heights",
    category: "espuma",
    prices: [
      { sizeLabel: "1.5PLZ 7\"", price: 200 },
      { sizeLabel: "2.0PLZ 7\"", price: 260 },
      { sizeLabel: "2.0PLZ 8\"", price: 280 }
    ]
  },
  {
    brand: "ZEBRA 20",
    model: "ZEBRA 20 - various heights",
    category: "espuma",
    prices: [
      { sizeLabel: "1.5PLZ 8\"", price: 260 },
      { sizeLabel: "2.0PLZ 8\"", price: 310 }
    ]
  }
];

async function seed() {
  try {
    // Verificar que existe MONGO_URI
    if (!process.env.MONGO_URI) {
      throw new Error('❌ MONGO_URI no encontrado en .env');
    }

    console.log('🔄 Conectando a MongoDB...');
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ Conectado a MongoDB');

    console.log('🗑️  Eliminando productos existentes...');
    await Product.deleteMany({});
    console.log('✅ Productos eliminados');

    console.log('📦 Insertando nuevos productos...');
    const created = await Product.insertMany(products);
    console.log(`✅ ${created.length} productos insertados exitosamente`);

    await mongoose.disconnect();
    console.log('👋 Desconectado de MongoDB');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error en seed:', error.message);
    await mongoose.disconnect();
    process.exit(1);
  }
}

seed();