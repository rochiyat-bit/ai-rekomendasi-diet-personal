import { sequelize } from './models';
import { Food } from './models';
import { indonesianFoods } from './seeders/foods';

async function seed() {
  try {
    console.log('🌱 Starting database seeding...');

    // Sync database (create tables if they don't exist)
    await sequelize.sync({ force: false });
    console.log('✅ Database synced');

    // Check if foods already exist
    const existingFoodsCount = await Food.count();

    if (existingFoodsCount > 0) {
      console.log(`ℹ️  Database already has ${existingFoodsCount} foods. Skipping food seeding.`);
    } else {
      // Seed foods
      console.log('🍎 Seeding foods...');
      await Food.bulkCreate(indonesianFoods as any);
      console.log(`✅ Successfully seeded ${indonesianFoods.length} foods`);
    }

    console.log('✨ Seeding completed!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
}

seed();
