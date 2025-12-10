import express, { Application, Request, Response } from 'express'
import cors from 'cors'
import corsOptions from './infrastructure/middlewares/cors.js'
import { routerRegister } from 'features/auth/register/endpoint.js'
import { routerLogin } from 'features/auth/login/endpoints.js'

export const app: Application = express()
app.use(cors(corsOptions))
app.use(express.json())
app.get('/', (req: Request, res: Response) => {
  res.json({ msg: 'Api Funcionando com Sucesso' })
})
app.use('/api/auth', routerRegister)
app.use('/api/auth', routerLogin)
