import bcrypt from 'bcryptjs'

export class Encryption {
  async encryptPassword(password: string) {
    const salt = await bcrypt.genSalt(10)
    const hash = await bcrypt.hash(password, salt)
    return hash
  }

  async compare(password: string, hashedPassword: string) {
    const isMatch = await bcrypt.compare(password, hashedPassword)
    return isMatch
  }
}
