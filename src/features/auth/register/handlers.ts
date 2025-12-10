import { Encryption } from 'infrastructure/security/encryption/encryptionPassword'
import {
  CONFLICTERROR,
  VALUEERROR,
} from 'infrastructure/middlewares/application-erros'
import type { IUserRepository } from '../shared/interface'
import { ValidateUserRegister, type UseRegisterInput } from './dto'

export class UserRegisterHandler {
  constructor(
    private repository: IUserRepository,
    private encript: Encryption,
  ) {
    this.repository = repository
    this.encript = encript
  }
  async execute(auth: UseRegisterInput) {
    const { name, email, password } = auth

    if (!name || !email || !password) {
      throw new VALUEERROR('Campos inválidos')
    }

    const validate = ValidateUserRegister(auth)
    if (!validate.isValid) {
      throw new VALUEERROR('Campos inválidos')
    }

    const isExistingEmail = await this.repository.findByemail(auth.email)

    if (isExistingEmail) {
      throw new CONFLICTERROR('Email já Cadastrado')
    }

    const passwordHash = await this.encript.encryptPassword(auth.password)

    const UserEncript = { name, email, password: passwordHash }

    await this.repository.register(UserEncript)
  }
}
