import type { Encryption } from 'infrastructure/security/encryption/encryptionPassword'
import type { IUserRepository } from '../shared/interface'
import type { TokenManager } from 'infrastructure/middlewares/tokenGenerate'
import {
  NOTFOUND,
  UNAUTHORIZED,
  VALUEERROR,
} from 'infrastructure/middlewares/application-erros'
import { ValidateUserLogin, type UseLoginInput } from './dto'

export class UseLoginHandler {
  constructor(
    private repository: IUserRepository,
    private hasher: Encryption,
    private tokenService: TokenManager,
  ) {
    this.repository = repository
    this.hasher = hasher
    this.tokenService = tokenService
  }

  async execute(userLogin: UseLoginInput) {
    const { email, password } = userLogin

    if (!email || !password) {
      throw new UNAUTHORIZED('Campos obrigatórios vázios')
    }

    const valueValidate = ValidateUserLogin(userLogin)
    if (!valueValidate.isValid) {
      throw new VALUEERROR('Formato incorreto')
    }

    const user = await this.repository.findByemail(email)
    if (!user) {
      throw new NOTFOUND('Credenciais inválidas')
    }

    const isValidPassword = this.hasher.compare(password, user.password)
    if (!isValidPassword) {
      throw new UNAUTHORIZED('Credenciais inválidas')
    }
    const payloadWithoutPass = {
      id: user._id.toString(),
      email: user.email,
      name: user.name,
    }

    const token = this.tokenService.generateToken(payloadWithoutPass)
    console.log('Esse é o meu token', token)
    return token
  }
}
