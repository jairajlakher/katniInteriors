import { EntitySchema } from 'typeorm';

export const LeadEntity = new EntitySchema({
  name: 'Lead',
  tableName: 'leads',
  columns: {
    id: {
      type: 'bigint',
      primary: true,
      generated: true,
    },
    name: {
      type: 'varchar',
      length: 120,
    },
    phone: {
      type: 'varchar',
      length: 15,
    },
    whatsAppOptIn: {
      name: 'whatsapp_opt_in',
      type: 'boolean',
      default: true,
    },
    city: {
      type: 'varchar',
      length: 80,
    },
    services: {
      type: 'text',
      array: true,
      default: () => "'{}'",
    },
    propertyType: {
      name: 'property_type',
      type: 'varchar',
      length: 80,
    },
    budget: {
      type: 'varchar',
      length: 60,
    },
    requirements: {
      type: 'text',
      nullable: true,
    },
    status: {
      type: 'varchar',
      length: 30,
      default: 'new',
    },
    utmSource: {
      name: 'utm_source',
      type: 'varchar',
      length: 120,
      nullable: true,
    },
    utmMedium: {
      name: 'utm_medium',
      type: 'varchar',
      length: 120,
      nullable: true,
    },
    utmCampaign: {
      name: 'utm_campaign',
      type: 'varchar',
      length: 160,
      nullable: true,
    },
    utmContent: {
      name: 'utm_content',
      type: 'varchar',
      length: 160,
      nullable: true,
    },
    utmTerm: {
      name: 'utm_term',
      type: 'varchar',
      length: 160,
      nullable: true,
    },
    fbclid: {
      type: 'varchar',
      length: 255,
      nullable: true,
    },
    pageUrl: {
      name: 'page_url',
      type: 'text',
      nullable: true,
    },
    createdAt: {
      name: 'created_at',
      type: 'timestamptz',
      createDate: true,
    },
  },
  indices: [
    {
      name: 'idx_leads_created_at',
      columns: ['createdAt'],
    },
    {
      name: 'idx_leads_city_status',
      columns: ['city', 'status'],
    },
  ],
});
