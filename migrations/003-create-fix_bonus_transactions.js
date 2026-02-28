"use strict";

module.exports = {
  async up(queryInterface, Sequelize) {
    // Удаление старого индекса:
    await queryInterface.removeIndex(
      "bonus_transactions",
      "bonus_transactions_request_id_uq",
    );

    // добавляем правильный уникальный индекс по (user_id, request_id)
    await queryInterface.addIndex(
      "bonus_transactions",
      ["user_id", "request_id"], // уникальна пара ["user_id", "request_id"]
      {
        name: "bonus_transactions_user_request_uq", //  новое имя индекса
        unique: true, // индекс будет уникальным
        where: {
          request_id: { [Sequelize.Op.ne]: null }, // применяется только к строкам где request_id не равен NULL
        },
      },
    );
  },

  async down(queryInterface, Sequelize) {
    try {
      await queryInterface.removeIndex(
        "bonus_transactions",
        "bonus_transactions_request_id_uq",
      );
    } catch (error) {}

    // вернуть старый индекс
    await queryInterface.addIndex("bonus_transactions", ["request_id"], {
      name: "bonus_transactions_request_id_uq",
      unique: true,
      where: {
        request_id: { [Sequelize.Op.ne]: null },
      },
    });
  },
};
