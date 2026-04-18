require('dotenv').config();
const { sequelize } = require('./models');

async function resetAndSeed() {
  try {
    console.log('🗑️  Clearing database...');
    await sequelize.drop();
    console.log('✓ Database cleared');
    
    console.log('🌱 Running seed script...');
    require('./seed.js');
  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
}

resetAndSeed();
