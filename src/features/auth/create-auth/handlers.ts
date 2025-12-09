import { Router, Request, Response, type NextFunction } from 'express'
import { CONFLICTERROR, VALUEERROR } from 'middlewares/erros/application-erros'
import { Encryption } from 'utils/encryption/encryptionPassword'
import type { ICreateRepository } from './interface'
import type { AuthDataInput } from './dtos'



export class CreateAuthHandler {
  constructor(private repository: ICreateRepository) {
    this.repository = repository
  }
  async execute(auth: AuthDataInput) {
    const { name, email, password } = auth

    // Validação de dados
    if (!name || !email || !password) {
      throw new VALUEERROR('Campos inválidos')
    }
    // Verifica se já Existe

    const isExistingEmail = await this.repository.findByemail(auth.email)

    if (isExistingEmail) {
      throw new CONFLICTERROR('Email já Cadastrado')
    }
    // Cria o Hash Para a senha

    const passwordHash = await Encryption.encryptPassword(auth.password)

    //preparar pra salvar
    const encriptUser = { name, email, password: passwordHash }

    await this.repository.create(encriptUser)
  }
}


