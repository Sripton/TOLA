import { BonusTransaction } from "../models/BonusTransaction"; // модель

type AppError = Error & { status?: number }; // ошибка

// функция выкидывает ошибку
function createAppError(message: string, status: number): AppError {
  const error = new Error(message) as AppError; // сообщение об ошибке
  error.status = status; // код ошибки
  return error; // ошибка
}

//  параметр id пользователя
export async function getUserBalance(userId: string): Promise<number> {
  // начисления
  const accruals = await BonusTransaction.findAll({
    where: {
      user_id: userId, // id пользователя
      type: "accrual", // тип - начисление
    },
  });

  // сумируем все начисления данного пользотвеля
  const balance = accruals.reduce((sum, tx) => sum + tx.amount, 0);

  // TODO: учитывать expires_at
  // TODO: учитывать spend
  // TODO: учитывать конкурентные списания
  return balance; // возвращаем сумму  400 
}

export async function spendBonus(
  userId: string,
  amount: number,
): Promise<void> {
  // считаем баланс 
  const balance = await getUserBalance(userId); // 1400

  // если баланс меньше выкидывем ошибку
  if (balance < amount) { 
    throw createAppError("Not enough bonus", 400);
  }

  // создаем 
  await BonusTransaction.create({
    user_id: userId,
    type: "spend",
    amount,
    expires_at: null,
    request_id: null,
  });
}
