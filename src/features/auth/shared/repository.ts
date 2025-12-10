import type { UseRegisterInput } from '../register/dto'
import type { IUserRepository } from './interface'
import { UserModel, type IUserDocument } from './models'

export class MongoRepository implements IUserRepository {
  async register(auth: UseRegisterInput): Promise<void> {
    const newauth = new UserModel(auth)
    await newauth.save()
  }
  async findByemail(email: string): Promise<IUserDocument | null> {
    return await UserModel.findOne({ email })
  }

  async login(email: string): Promise<IUserDocument | null> {
    return await UserModel.findOne({ email }).select('-password')
  }

  async updateUser(
    userEmail: string,
    update: Partial<UseRegisterInput>,
  ): Promise<IUserDocument | null> {
    console.log(update)
    return await UserModel.findOneAndUpdate({ userEmail })
  }

  async deleteUser(email: string): Promise<void> {
    await UserModel.findOneAndDelete({ email })
  }
}
