// src/seeders/seed.js

const bcrypt = require('bcryptjs');
const { sequelize, User, CruisePackage, CruiseTier, Flight, TransportType } = require('../models');

const seedDatabase = async () => {
  try {
    console.log('Seeding database...');

    const demoPassword = await bcrypt.hash('demo123', 10);

    await User.bulkCreate([
      {
        id: '11111111-1111-1111-1111-111111111111',
        email: 'passenger@directcruise.com',
        passwordHash: demoPassword,
        fullName: 'John Otieno',
        role: 'passenger',
        isVerified: true
      },
      {
        id: '22222222-2222-2222-2222-222222222222',
        email: 'admin@directcruise.com',
        passwordHash: demoPassword,
        fullName: 'Admin User',
        role: 'admin',
        isVerified: true
      },
      {
        id: '33333333-3333-3333-3333-333333333333',
        email: 'vendor@directcruise.com',
        passwordHash: demoPassword,
        fullName: 'John Driver',
        role: 'vendor',
        isVerified: true
      }
    ], { ignoreDuplicates: true });

    console.log('Users seeded');

    const medGems = await CruisePackage.create({
      id: 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa',
      name: 'Mediterranean Gems',
      shipName: 'MSC Splendida',
      durationDays: 7,
      departurePort: 'Genoa, Italy',
      itinerary: [
        { day: 1, port: 'Genoa, Italy', description: 'Embarkation' },
        { day: 2, port: 'Rome, Italy', description: 'Full day shore excursion' },
        { day: 3, port: 'Naples, Italy', description: 'Pompeii and Amalfi Coast' },
        { day: 4, port: 'At Sea', description: 'Enjoy onboard amenities' },
        { day: 5, port: 'Barcelona, Spain', description: 'Sagrada Familia' },
        { day: 6, port: 'Palma de Mallorca', description: 'Beach and cathedral' },
        { day: 7, port: 'Genoa, Italy', description: 'Disembarkation' }
      ],
      basePriceUsd: 1200,
      isActive: true
    });

    console.log('Cruise packages seeded');

    await CruiseTier.bulkCreate([
      {
        cruisePackageId: medGems.id,
        tierName: 'Interior',
        tierLevel: 1,
        description: 'Comfortable interior cabin. Perfect for budget-conscious travelers.',
        priceMultiplier: 1.0,
        hasBalcony: false,
        hasWindow: false,
        maxOccupancy: 2,
        availableCapacity: 50
      },
      {
        cruisePackageId: medGems.id,
        tierName: 'Ocean View',
        tierLevel: 2,
        description: 'Beautiful ocean view from your window.',
        priceMultiplier: 1.3,
        hasBalcony: false,
        hasWindow: true,
        maxOccupancy: 2,
        availableCapacity: 30
      },
      {
        cruisePackageId: medGems.id,
        tierName: 'Balcony',
        tierLevel: 3,
        description: 'Private balcony with stunning sea views.',
        priceMultiplier: 1.8,
        hasBalcony: true,
        hasWindow: true,
        maxOccupancy: 2,
        availableCapacity: 40
      },
      {
        cruisePackageId: medGems.id,
        tierName: 'Suite',
        tierLevel: 4,
        description: 'Luxury suite with separate living area.',
        priceMultiplier: 3.0,
        hasBalcony: true,
        hasWindow: true,
        maxOccupancy: 4,
        availableCapacity: 10
      }
    ]);

    console.log('Cabin tiers seeded');

    await Flight.bulkCreate([
      {
        origin: 'NBO',
        originName: 'Jomo Kenyatta International Airport, Nairobi',
        destination: 'GOA',
        destinationName: 'Genoa Cristoforo Colombo Airport, Italy',
        airline: 'Kenya Airways',
        flightNumber: 'KQ123',
        departureTime: new Date('2026-07-14T23:59:00Z'),
        arrivalTime: new Date('2026-07-15T08:30:00Z'),
        duration: '8h 30m',
        stops: 0,
        economyPrice: 650,
        premiumPrice: 1100,
        businessPrice: 2200
      },
      {
        origin: 'NBO',
        originName: 'Jomo Kenyatta International Airport, Nairobi',
        destination: 'BCN',
        destinationName: 'Barcelona-El Prat Airport, Spain',
        airline: 'Ethiopian Airlines',
        flightNumber: 'ET456',
        departureTime: new Date('2026-07-14T22:00:00Z'),
        arrivalTime: new Date('2026-07-15T07:00:00Z'),
        duration: '9h 00m',
        stops: 1,
        economyPrice: 600,
        premiumPrice: 1000,
        businessPrice: 2000
      }
    ]);

    console.log('Flights seeded');

    await TransportType.bulkCreate([
      {
        name: 'Private Car',
        capacityMin: 1,
        capacityMax: 4,
        priceFactor: 1.0,
        description: 'Standard sedan. Perfect for solo travelers or couples.',
        isActive: true
      },
      {
        name: 'Minivan / Shuttle',
        capacityMin: 5,
        capacityMax: 8,
        priceFactor: 0.7,
        description: 'Shared or private minivan. Great for groups.',
        isActive: true
      },
      {
        name: 'Luxury Car',
        capacityMin: 1,
        capacityMax: 3,
        priceFactor: 2.5,
        description: 'Mercedes-Benz or similar. Premium experience.',
        isActive: true
      }
    ]);

    console.log('Transport types seeded');
    console.log('Database seeding completed successfully');

    process.exit(0);
  } catch (error) {
    console.error('Seeding error:', error);
    process.exit(1);
  }
};

seedDatabase();