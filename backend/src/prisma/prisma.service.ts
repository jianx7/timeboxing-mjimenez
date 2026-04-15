import { Injectable, OnModuleInit, OnModuleDestroy } from '@nestjs/common';
import { PrismaClient } from '@prisma/client/extension';

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit, OnModuleDestroy {
  //CONTENIDO
  //
  //SE EJECUTA CUANDO EL MÓDULO ES INICIALIZADO
  async onModuleInit() {
    await this.$connect();
  }
  //
  //SE EJECUTA CUANDO SE CIERRRA LA APP
  async onModuleDestroy() {
    await this.$disconnect();
  }
}
