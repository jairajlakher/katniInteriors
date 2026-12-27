class AddRequirementsToLeads1735272600000 {
  name = 'AddRequirementsToLeads1735272600000';

  async up(queryRunner) {
    await queryRunner.query(
      `ALTER TABLE leads ADD COLUMN IF NOT EXISTS requirements TEXT`
    );
  }

  async down(queryRunner) {
    await queryRunner.query(
      `ALTER TABLE leads DROP COLUMN IF EXISTS requirements`
    );
  }
}

module.exports = { AddRequirementsToLeads1735272600000 };
