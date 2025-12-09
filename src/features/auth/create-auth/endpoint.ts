import { Router, Request, Response, NextFunction } from "express"
import { CreateAuthHandler } from "./handlers"
import { IMongoCreateRepository } from "./repository"

const repository = new IMongoCreateRepository()
const handler = new CreateAuthHandler(repository)

const routerauth = Router()

routerauth.post(
  '/singup',
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      await handler.execute(req.body)
      return res.json({
        success: true,
        message: 'Usuário Criado com Sucesso',
        data: null,
      })
    } catch (err) {
      next(err)
    }
  },
)
