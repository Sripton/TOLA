"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    /**
     * Add seed commands here.
     *
     * Example:
     * await queryInterface.bulkInsert('People', [{
     *   name: 'John Doe',
     *   isBetaMember: false
     * }], {});
     */
    await queryInterface.bulkInsert(
      "users",
      [
        {
          id: "11111111-1111-1111-1111-111111111111",
          name: "Alice",
          created_at: Sequelize.literal("NOW()"),
          updated_at: Sequelize.literal("NOW()"),
        },
        {
          id: "22222222-2222-2222-2222-222222222222",
          name: "Bob",
          created_at: Sequelize.literal("NOW()"),
          updated_at: Sequelize.literal("NOW()"),
        },
        {
          id: "33333333-3333-3333-3333-333333333333",
          name: "Charlie",
          created_at: Sequelize.literal("NOW()"),
          updated_at: Sequelize.literal("NOW()"),
        },
      ],
      {},
    );
  },

  async down(queryInterface, Sequelize) {
    /**
     * Add commands to revert seed here.
     *
     * Example:
     * await queryInterface.bulkDelete('People', null, {});
     */
  },
};
