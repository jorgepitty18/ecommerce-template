import { Module, Global } from "@nestjs/common";
import Redis from "ioredis";
import { env } from "../config/env";

export const REDIS = "REDIS";

@Global()
@Module({
  providers: [
    { provide: REDIS, useFactory: () => new Redis(env.redis.url) },
  ],
  exports: [REDIS],
})
export class RedisModule {}
