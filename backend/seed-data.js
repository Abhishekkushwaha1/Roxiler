// Sample data for testing
const seedData = [
  {
    role: 'admin',
    users: [
      {
        name: 'Administrator Account',
        email: 'admin@example.com',
        password: 'Admin@123',
        address: '123 Admin Street, Admin City, AC 12345',
      }
    ]
  },
  {
    role: 'store_owner',
    users: [
      {
        name: 'John Store Owner',
        email: 'owner1@example.com',
        password: 'Owner@123',
        address: '456 Business Ave, Commerce City, CC 54321',
      },
      {
        name: 'Jane Store Manager',
        email: 'owner2@example.com',
        password: 'Owner@456',
        address: '789 Market Street, Trade Town, TT 98765',
      }
    ]
  },
  {
    role: 'user',
    users: [
      {
        name: 'Regular User Account',
        email: 'user@example.com',
        password: 'User@123',
        address: '321 Main Street, City Center, CC 11111',
      },
      {
        name: 'Another Test User',
        email: 'testuser@example.com',
        password: 'Test@456',
        address: '654 Side Street, Side City, SC 22222',
      }
    ]
  }
];

const stores = [
  {
    name: 'Premium Coffee House',
    address: '123 Coffee Street, Downtown, City 12345',
    owner_email: 'owner1@example.com'
  },
  {
    name: 'Fresh Grocery Mart',
    address: '456 Shopping Center, Midtown, City 54321',
    owner_email: 'owner1@example.com'
  },
  {
    name: 'Fashion Boutique Store',
    address: '789 Fashion Plaza, Uptown, City 98765',
    owner_email: 'owner2@example.com'
  },
  {
    name: 'Quick Bite Restaurant',
    address: '321 Food Court, Downtown, City 11111',
    owner_email: 'owner2@example.com'
  }
];

module.exports = { seedData, stores };
