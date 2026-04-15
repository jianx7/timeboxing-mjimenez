import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class UsersService {
  constructor(private readonly prisma:PrismaService){}

  //LISTAR TODOS
  async findAll(){
    return this.primas.user.findMany()
  }
}
