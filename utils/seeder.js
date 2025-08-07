// utils/seedReports.js
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { faker } from '@faker-js/faker';
import Report from '../model/Report.js';

dotenv.config();
const MONGO_URI = process.env.MONGO_URI;

const seedReports = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('✅ MongoDB Connected');

    await Report.deleteMany();

    const reports = Array.from({ length: 100 }).map(() => ({
      reportName: faker.company.catchPhrase(),
      dateGenerated: faker.date.recent({ days: 30 }),
      audience: faker.company.name(),
      keyMetricsSummary: faker.lorem.sentences(2),
    }));

    await Report.insertMany(reports);
    console.log('✅ Seeded 100 Reports');
    process.exit();
  } catch (err) {
    console.error('❌ Seeder Error:', err);
    process.exit(1);
  }
};

seedReports();
