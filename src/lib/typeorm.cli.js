const { DataSource } = require('typeorm');
const {
  CreateLeadsTable1735272000000,
} = require('./migrations/1735272000000-CreateLeadsTable');
const {
  AddRequirementsToLeads1735272600000,
} = require('./migrations/1735272600000-AddRequirementsToLeads');

try { process.loadEnvFile?.('.env.local'); } catch {}
try { process.loadEnvFile?.('.env'); } catch {}

module.exports = new DataSource({
  type: 'postgres',
  url: process.env.DATABASE_URL,
  ssl: process.env.DATABASE_URL?.includes('sslmode=require')
    ? { rejectUnauthorized: false }
    : false,
  migrations: [
    CreateLeadsTable1735272000000,
    AddRequirementsToLeads1735272600000,
  ],
});
