import { ConflictException, Injectable } from '@nestjs/common';
import { DatabaseService } from '../../config/database/database.service.js';
import { RegisterDto } from './dto/regiseter.dto.js';

@Injectable()
export class AuthService {
  constructor(private readonly prisma: DatabaseService) { }

  async login(payload: any) { }

  async register(payload: RegisterDto) {

    const { email, name, age, password } = payload

    const user = await this.prisma.user.findUnique({ where: { email } })
    if (user) throw new ConflictException("Chuchvara")

    await this.prisma.user.create({
      data: { name, age, email, password }
    })
  }
}
