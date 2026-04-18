require('dotenv').config();
const { User, Store, Rating, sequelize } = require('./models');
const { seedData, stores } = require('./seed-data');

async function seed() {
  try {
    console.log('🌱 Starting database seeding...');

    // Sync database
    await sequelize.sync({ force: false });
    console.log('✓ Database synchronized');

    // Check if users already exist
    const existingUsers = await User.count();
    if (existingUsers > 0) {
      console.log('✓ Users already exist, skipping seed');
      return;
    }

    // Create admin user
    const admin = await User.create({
      name: 'Administrator Account',
      email: 'admin@example.com',
      password: 'Admin@123',
      address: '123 Admin Street, Admin City, AC 12345',
      role: 'admin',
    });
    console.log('✓ Created admin user');

    // Create store owners
    const owner1 = await User.create({
      name: 'John Michael Store Owner Professional',
      email: 'owner1@example.com',
      password: 'Owner@123',
      address: '456 Business Ave, Commerce City, CC 54321',
      role: 'store_owner',
    });

    const owner2 = await User.create({
      name: 'Jane Marie Store Manager Professional',
      email: 'owner2@example.com',
      password: 'Owner@456',
      address: '789 Market Street, Trade Town, TT 98765',
      role: 'store_owner',
    });
    console.log('✓ Created store owner users');

    // Create regular users
    const user1 = await User.create({
      name: 'Regular Customer Account Professional',
      email: 'user@example.com',
      password: 'User@123',
      address: '321 Main Street, City Center, CC 11111',
      role: 'user',
    });

    const user2 = await User.create({
      name: 'Another Professional Test User Account',
      email: 'testuser@example.com',
      password: 'Test@456',
      address: '654 Side Street, Side City, SC 22222',
      role: 'user',
    });
    console.log('✓ Created regular users');

    // Create stores
    const store1 = await Store.create({
      name: 'Premium Coffee House Restaurant Professional',
      address: '123 Coffee Street, Downtown, City 12345',
      owner_id: owner1.id,
    });

    const store2 = await Store.create({
      name: 'Fresh Grocery Mart Market Shopping Center',
      address: '456 Shopping Center, Midtown, City 54321',
      owner_id: owner1.id,
    });

    const store3 = await Store.create({
      name: 'Fashion Boutique Store Clothing Designer',
      address: '789 Fashion Plaza, Uptown, City 98765',
      owner_id: owner2.id,
    });

    const store4 = await Store.create({
      name: 'Quick Bite Restaurant Dining Establishment',
      address: '321 Food Court, Downtown, City 11111',
      owner_id: owner2.id,
    });
    console.log('✓ Created stores');

    // Create sample ratings
    await Rating.create({
      user_id: user1.id,
      store_id: store1.id,
      rating: 5,
      review: 'Excellent coffee and friendly staff!',
    });

    await Rating.create({
      user_id: user1.id,
      store_id: store2.id,
      rating: 4,
      review: 'Good selection of fresh produce',
    });

    await Rating.create({
      user_id: user2.id,
      store_id: store1.id,
      rating: 4,
      review: 'Great atmosphere, bit pricey',
    });

    await Rating.create({
      user_id: user2.id,
      store_id: store3.id,
      rating: 5,
      review: 'Amazing fashion collection!',
    });

    await Rating.create({
      user_id: user1.id,
      store_id: store3.id,
      rating: 3,
      review: 'Average prices, decent quality',
    });

    await Rating.create({
      user_id: user2.id,
      store_id: store4.id,
      rating: 5,
      review: 'Delicious food, fast service',
    });

    console.log('✓ Created sample ratings');

    console.log('\n✅ Database seeding completed successfully!\n');
    console.log('Test Accounts:');
    console.log('Admin: admin@example.com / Admin@123');
    console.log('Store Owner 1: owner1@example.com / Owner@123');
    console.log('Store Owner 2: owner2@example.com / Owner@456');
    console.log('User 1: user@example.com / User@123');
    console.log('User 2: testuser@example.com / Test@456');

    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding failed:', error);
    process.exit(1);
  }
}

// Run seeding
seed();
