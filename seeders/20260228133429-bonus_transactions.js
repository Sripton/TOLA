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
      "bonus_transactions",
      [ 
        {
          id: "aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa",
          user_id: "11111111-1111-1111-1111-111111111111",
          type: "accrual",
          amount: 300,
          expires_at: Sequelize.literal("NOW() + INTERVAL '30 days'"),
          request_id: null,
          created_at: Sequelize.literal("NOW()"),
          updated_at: Sequelize.literal("NOW()"),
        },
        {
          id: "bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb",
          user_id: "11111111-1111-1111-1111-111111111111",
          type: "spend",
          amount: 50,
          expires_at: null,
          request_id: "request-spend-001",
          created_at: Sequelize.literal("NOW()"),
          updated_at: Sequelize.literal("NOW()"),
        },
        {
          id: "cccccccc-cccc-cccc-cccc-cccccccccccc",
          user_id: "11111111-1111-1111-1111-111111111111",
          type: "accrual",
          amount: 100,
          expires_at: Sequelize.literal("NOW() - INTERVAL '30 days'"),
          request_id: null,
          created_at: Sequelize.literal("NOW()"),
          updated_at: Sequelize.literal("NOW()"),
        },
        {
          id: "dddddddd-dddd-dddd-dddd-dddddddddddd",
          user_id: "22222222-2222-2222-2222-222222222222",
          type: "accrual",
          amount: 1000,
          expires_at: Sequelize.literal("NOW() + INTERVAL '90 days'"),
          request_id: null,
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
