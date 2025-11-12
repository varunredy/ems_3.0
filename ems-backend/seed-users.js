// seed-users.js
const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
require('dotenv').config();
const Staff = require('./models/Staff');

async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ Connected to MongoDB');

    // Delete old records (optional)
    await Staff.deleteMany({});
    console.log('🧹 Cleared old staff records');

    // Create admin user
    const hashedPassword = await bcrypt.hash('12345', 10);
    const admin = new Staff({
      employee_id: 'E001',
      password: hashedPassword,
      name: 'Varun Reddy',
      role: 'admin',
      email: 'varun@example.com',
    });

    await admin.save();
    console.log('✅ Admin user created successfully');
    console.log('👉 Login using: E001 / 12345');

    mongoose.connection.close();
  } catch (err) {
    console.error('❌ Error seeding users:', err.message);
    mongoose.connection.close();
  }
}

seed();
