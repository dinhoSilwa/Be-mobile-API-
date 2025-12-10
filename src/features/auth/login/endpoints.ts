import { TokenManager } from 'infrastructure/middlewares/tokenGenerate'
import { Encryption } from 'infrastructure/security/encryption/encryptionPassword'
import { MongoRepository } from '../shared/repository'
import { UseLoginHandler } from './handler'
import { Router, Request, Response, type NextFunction } from 'express'

const hasher = new Encryption()
const tokenService = new TokenManager()
const repository = new MongoRepository()
const handler = new UseLoginHandler(repository, hasher, tokenService)

export const routerLogin = Router()

routerLogin.post(
  '/login',
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      await handler.execute(req.body)
      return res.json({
        success: true,
        message: 'Login Realizado com Sucesso',
      })
    } catch (err) {
      next(err)
    }
  },
)
