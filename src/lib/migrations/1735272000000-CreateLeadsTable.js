class CreateLeadsTable1735272000000 {
  name = 'CreateLeadsTable1735272000000';

  async up(queryRunner) {
    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS leads (
        id BIGSERIAL PRIMARY KEY,
        name VARCHAR(120) NOT NULL,
        phone VARCHAR(15) NOT NULL,
        whatsapp_opt_in BOOLEAN NOT NULL DEFAULT TRUE,
        city VARCHAR(80) NOT NULL,
        services TEXT[] NOT NULL DEFAULT '{}',
        property_type VARCHAR(80) NOT NULL,
        budget VARCHAR(60) NOT NULL,
        status VARCHAR(30) NOT NULL DEFAULT 'new',
        utm_source VARCHAR(120),
        utm_medium VARCHAR(120),
        utm_campaign VARCHAR(160),
        utm_content VARCHAR(160),
        utm_term VARCHAR(160),
        fbclid VARCHAR(255),
        page_url TEXT,
        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
      )
    `);

    await queryRunner.query(
      `CREATE INDEX IF NOT EXISTS idx_leads_created_at ON leads (created_at DESC)`
    );
    await queryRunner.query(
      `CREATE INDEX IF NOT EXISTS idx_leads_city_status ON leads (city, status)`
    );
  }

  async down(queryRunner) {
    await queryRunner.query(`DROP INDEX IF EXISTS idx_leads_city_status`);
    await queryRunner.query(`DROP INDEX IF EXISTS idx_leads_created_at`);
    await queryRunner.query(`DROP TABLE IF EXISTS leads`);
  }
}

module.exports = { CreateLeadsTable1735272000000 };
