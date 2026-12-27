import { DataSource } from 'typeorm';
import { LeadEntity } from './entities/Lead';

let dataSource;

export async function getLeadRepository() {
  if (!dataSource) {
    dataSource = new DataSource({
      type: 'postgres',
      url: process.env.DATABASE_URL,
      ssl: process.env.DATABASE_URL?.includes('sslmode=require')
        ? { rejectUnauthorized: false }
        : false,
      entities: [LeadEntity],
    });
  }

  if (!dataSource.isInitialized) {
    await dataSource.initialize();
  }

  return dataSource.getRepository(LeadEntity);
}
