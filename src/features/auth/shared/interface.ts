import type { UseRegisterInput } from '../register/dto'
import type { IUserDocument } from './models'

export interface IUserRepository {
  register(_user: UseRegisterInput): Promise<void>
  findByemail(_email: string): Promise<IUserDocument | null>
  login(_user: string): Promise<IUserDocument | null>
  deleteUser(_email: string): Promise<void>
  updateUser(
    _email: string,
    _userupdate: Partial<UseRegisterInput>,
  ): Promise<IUserDocument | null>
}
