import { Body, Controller, Get, NotFoundException, Param, Post } from '@nestjs/common';
import { TicketsService } from './tickets.service';
import { PublicTicketDto } from './public-ticket.dto';
@Controller('support')
export class PublicTicketsController {
  constructor(private readonly tickets: TicketsService) {}
  @Get(':slug') async workspace(@Param('slug') slug: string) { const organization = await this.tickets.publicOrganization(slug); if (!organization) throw new NotFoundException('This support page does not exist.'); return organization; }
  @Post(':slug/tickets') async create(@Param('slug') slug: string, @Body() data: PublicTicketDto) { return this.tickets.createPublic(slug, data); }
}
