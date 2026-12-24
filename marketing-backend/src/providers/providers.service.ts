import { Injectable, NotFoundException } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";
import { RedisService } from "../redis/redis.service";
import { ProviderFilterDto } from "./providers.schemas";

const CACHE_PREFIX = "providers:list:";

@Injectable()
export class ProvidersService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly redis: RedisService
  ) {}

  async findAll(filter: ProviderFilterDto) {
    const search = filter.search?.trim() || undefined;
    const category =
      filter.category && filter.category !== "Any category"
        ? filter.category
        : undefined;
    const businessType =
      filter.businessType && filter.businessType !== "Any"
        ? filter.businessType
        : undefined;

    const cacheKey = `${CACHE_PREFIX}${JSON.stringify({
      search: search?.toLowerCase() ?? "",
      category: category ?? "",
      businessType: businessType ?? "",
    })}`;

    const cached = await this.redis.getJson<{
      providers: unknown[];
      cached: boolean;
    }>(cacheKey);
    if (cached) {
      return { ...cached, cached: true };
    }

    const providers = await this.prisma.serviceProvider.findMany({
      where: {
        ...(category ? { categories: { has: category } } : {}),
        ...(businessType ? { businessTypes: { has: businessType } } : {}),
        ...(search
          ? {
              OR: [
                { name: { contains: search, mode: "insensitive" } },
                { tagline: { contains: search, mode: "insensitive" } },
                { about: { contains: search, mode: "insensitive" } },
              ],
            }
          : {}),
      },
      orderBy: { name: "asc" },
    });

    const payload = { providers, cached: false };
    await this.redis.setJson(cacheKey, payload);
    return payload;
  }

  async findOne(id: string) {
    const provider = await this.prisma.serviceProvider.findUnique({
      where: { id },
    });
    if (!provider) {
      throw new NotFoundException(`Service provider "${id}" not found`);
    }
    return provider;
  }
}
