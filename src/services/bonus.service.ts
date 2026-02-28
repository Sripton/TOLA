import { BonusTransaction } from "../models/BonusTransaction"; // модель

type AppError = Error & { status?: number }; // ошибка

// функция выкидывает ошибку
function createAppError(message: string, status: number): AppError {
  const error = new Error(message) as AppError; // сообщение об ошибке
  error.status = status; // код ошибки
  return error; // ошибка
}

// ? параметр id пользователя
export async function getUserBalance(userId: string): Promise<number> {
  // начисления
  const accruals = await BonusTransaction.findAll({
    where: {
      user_id: userId, // id пользователя
      type: "accrual", // тип - начисление
    },
  });

  const balance = accruals.reduce((sum, tx) => sum + tx.amount, 0);

  // TODO: учитывать expires_at
  // TODO: учитывать spend
  // TODO: учитывать конкурентные списания
  return balance; // 1400 
}

export async function spendBonus(
  userId: string,
  amount: number,
): Promise<void> {
  // Legacy-набросок: намеренно наивная реализация для задания.
  // Здесь специально нет транзакции, защиты от гонок и идемпотентности.
  const balance = await getUserBalance(userId);

  if (balance < amount) {
    throw createAppError("Not enough bonus", 400);
  }

  await BonusTransaction.create({
    user_id: userId,
    type: "spend",
    amount,
    expires_at: null,
    request_id: null,
  });
}
