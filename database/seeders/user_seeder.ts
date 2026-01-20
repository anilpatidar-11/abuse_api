import User from '#models/user'

export default class UserSeeder {
  async run() {
    await User.create({
      fullName: 'Anil Patidar',
      email: 'anil@gmail.com',
      password: 'anil@1234'
    })
  }
}
