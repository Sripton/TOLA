import { NextFunction, Request, Response } from "express";

import { BonusTransaction } from "../models/BonusTransaction"; // модель из  бд
import { User } from "../models/User"; // модель из  бд

// функуция для ошибки 
function httpError(
  message: string, //  сообщение об ошибке 
  status: number, // код ошибки 
): Error & { status: number } {
  const error = new Error(message) as Error & { status: number };
  error.status = status;
  return error;
}



// функция возвращает полтзовтаеля по его id 
export async function getUserById(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    // ищем пользовтаеля по id
    const user = await User.findByPk(req.params.id);

    // если пользовтельн не найден: вызов функции httpError
    if (!user) {
      throw httpError("User not found", 404);
    }
    // ответ 
    res.json(user);
  } catch (error) {
    next(error);
  }
}

export async function getUserBonusTransactions(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    const transactions = await BonusTransaction.findAll({
      where: { user_id: req.params.id },
      order: [["created_at", "DESC"]],
    });

    res.json(transactions);
  } catch (error) {
    next(error);
  }
}
