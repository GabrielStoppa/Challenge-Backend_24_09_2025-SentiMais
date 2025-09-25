import { INestApplication, Injectable, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit, OnModuleDestroy {
  async onModuleInit() {
    await this.$connect();
  }

  async enableShutdownHooks(app: INestApplication) {
    const closeApp = async () => {
      await app.close();
    };
    process.on('SIGINT', closeApp);
    process.on('SIGTERM', closeApp);
  }

  async onModuleDestroy() {
    await this.$disconnect();
  }
}


