import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Put,
  Query,
} from "@nestjs/common";
import { ZodValidationPipe } from "../common/pipes/zod-validation.pipe";
import {
  CreateChannelDto,
  CreateChannelSchema,
  CreatePlanDto,
  CreatePlanSchema,
  CreateTaskDto,
  CreateTaskSchema,
  UpdateChannelDto,
  UpdateChannelSchema,
  UpdatePlanDto,
  UpdatePlanSchema,
  UpdateTaskDto,
  UpdateTaskSchema,
  SaveWorkspaceDto,
  SaveWorkspaceSchema,
} from "./plans.schemas";
import { PlansService } from "./plans.service";

@Controller("api/plans")
export class PlansController {
  constructor(private readonly plansService: PlansService) {}

  @Post()
  createPlan(@Body(new ZodValidationPipe(CreatePlanSchema)) dto: CreatePlanDto) {
    return this.plansService.createPlan(dto);
  }

  @Get()
  findAllPlans(@Query("founderId") founderId?: string) {
    return this.plansService.findAllPlans(founderId);
  }

  @Get(":id")
  findPlanById(@Param("id") id: string) {
    return this.plansService.findPlanById(id);
  }

  @Patch(":id")
  updatePlan(
    @Param("id") id: string,
    @Body(new ZodValidationPipe(UpdatePlanSchema)) dto: UpdatePlanDto
  ) {
    return this.plansService.updatePlan(id, dto);
  }

  @Delete(":id")
  deletePlan(@Param("id") id: string) {
    return this.plansService.deletePlan(id);
  }

  @Put(":id/workspace")
  saveWorkspace(
    @Param("id") id: string,
    @Body(new ZodValidationPipe(SaveWorkspaceSchema)) dto: SaveWorkspaceDto
  ) {
    return this.plansService.saveWorkspace(id, dto);
  }

  // --- Channels ---

  @Get(":planId/channels")
  listChannels(@Param("planId") planId: string) {
    return this.plansService.listChannels(planId);
  }

  @Post(":planId/channels")
  createChannel(
    @Param("planId") planId: string,
    @Body(new ZodValidationPipe(CreateChannelSchema)) dto: CreateChannelDto
  ) {
    return this.plansService.createChannel(planId, dto);
  }

  @Patch(":planId/channels/:channelId")
  updateChannel(
    @Param("planId") planId: string,
    @Param("channelId") channelId: string,
    @Body(new ZodValidationPipe(UpdateChannelSchema)) dto: UpdateChannelDto
  ) {
    return this.plansService.updateChannel(planId, channelId, dto);
  }

  @Delete(":planId/channels/:channelId")
  deleteChannel(
    @Param("planId") planId: string,
    @Param("channelId") channelId: string
  ) {
    return this.plansService.deleteChannel(planId, channelId);
  }

  // --- Tasks ---

  @Get(":planId/tasks")
  listTasks(@Param("planId") planId: string) {
    return this.plansService.listTasks(planId);
  }

  @Post(":planId/tasks")
  createTask(
    @Param("planId") planId: string,
    @Body(new ZodValidationPipe(CreateTaskSchema)) dto: CreateTaskDto
  ) {
    return this.plansService.createTask(planId, dto);
  }

  @Patch(":planId/tasks/:taskId")
  updateTask(
    @Param("planId") planId: string,
    @Param("taskId") taskId: string,
    @Body(new ZodValidationPipe(UpdateTaskSchema)) dto: UpdateTaskDto
  ) {
    return this.plansService.updateTask(planId, taskId, dto);
  }

  @Delete(":planId/tasks/:taskId")
  deleteTask(
    @Param("planId") planId: string,
    @Param("taskId") taskId: string
  ) {
    return this.plansService.deleteTask(planId, taskId);
  }
}
