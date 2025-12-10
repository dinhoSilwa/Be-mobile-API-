import { Router, Request, Response, NextFunction } from 'express'
import { UserRegisterHandler } from './handlers'
import { MongoRepository } from '../shared/repository'
import { Encryption } from 'infrastructure/security/encryption/encryptionPassword'

const repository = new MongoRepository()
const encript = new Encryption()
const handler = new UserRegisterHandler(repository, encript)

export const routerRegister = Router()

routerRegister.post(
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
