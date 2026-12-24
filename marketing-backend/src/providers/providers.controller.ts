import { Controller, Get, Param, Query } from "@nestjs/common";
import { ZodValidationPipe } from "../common/pipes/zod-validation.pipe";
import {
  ProviderFilterDto,
  ProviderFilterSchema,
} from "./providers.schemas";
import { ProvidersService } from "./providers.service";

@Controller("api/providers")
export class ProvidersController {
  constructor(private readonly providersService: ProvidersService) {}

  @Get()
  findAll(
    @Query(new ZodValidationPipe(ProviderFilterSchema))
    filter: ProviderFilterDto
  ) {
    return this.providersService.findAll(filter);
  }

  @Get(":id")
  findOne(@Param("id") id: string) {
    return this.providersService.findOne(id);
  }
}
