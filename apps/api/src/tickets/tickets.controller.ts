import { Body, Controller, Delete, Get, Param, Patch, Post, Query, Req, UseGuards } from '@nestjs/common';
import { AuthGuard, AuthenticatedRequest } from '../auth/auth.guard';
import { AiService } from '../ai/ai.service';
import { CreateMessageDto, CreateTicketDto, UpdateTicketDto } from './create-ticket.dto';
import { TicketsService } from './tickets.service';
@UseGuards(AuthGuard)
@Controller('tickets')
export class TicketsController {
  constructor(private readonly tickets: TicketsService, private readonly ai: AiService) {}
  @Get() findAll(@Req() request: AuthenticatedRequest, @Query('organizationId') organizationId: string) { return this.tickets.findForOrganization(request.user.id, organizationId); }
  @Post() create(@Req() request: AuthenticatedRequest, @Body() data: CreateTicketDto) { return this.tickets.create(request.user.id, data); }
  @Get(':id') details(@Req() request: AuthenticatedRequest, @Param('id') ticketId: string) { return this.tickets.details(request.user.id, ticketId); }
  @Patch(':id') update(@Req() request: AuthenticatedRequest, @Param('id') ticketId: string, @Body() data: UpdateTicketDto) { return this.tickets.update(request.user.id, ticketId, data); }
  @Delete(':id') remove(@Req() request: AuthenticatedRequest, @Param('id') ticketId: string) { return this.tickets.remove(request.user.id, ticketId); }
  @Post(':id/ai-analysis') async analyze(@Req() request: AuthenticatedRequest, @Param('id') ticketId: string) { return this.ai.analyze(await this.tickets.details(request.user.id, ticketId)); }
  @Post(':id/messages') addMessage(@Req() request: AuthenticatedRequest, @Param('id') ticketId: string, @Body() data: CreateMessageDto) { return this.tickets.addMessage(request.user.id, ticketId, data); }
}
