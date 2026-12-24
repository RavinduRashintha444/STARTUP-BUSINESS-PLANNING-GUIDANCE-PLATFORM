import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { PlansModule } from "./plans/plans.module";
import { PrismaModule } from "./prisma/prisma.module";
import { ProvidersModule } from "./providers/providers.module";
import { RedisModule } from "./redis/redis.module";

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    PrismaModule,
    RedisModule,
    PlansModule,
    ProvidersModule,
  ],
})
export class AppModule {}
