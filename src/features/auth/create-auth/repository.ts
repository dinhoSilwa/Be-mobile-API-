import { AuthModel } from "Models/authmodels"
import type { AuthDataInput, AuthDataOutPut } from "./dtos"
import type { ICreateRepository } from "./interface"

export class IMongoCreateRepository implements ICreateRepository {
  async create(auth: AuthDataInput): Promise<void> {
    const newauth = new AuthModel(auth)
    await newauth.save()
  }
  async findByemail(email: string): Promise<AuthDataOutPut | null> {
    return await AuthModel.findOne({ email })
  }
}