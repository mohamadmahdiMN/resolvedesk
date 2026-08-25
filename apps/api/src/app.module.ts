import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthController } from './auth/auth.controller';
import { AuthGuard } from './auth/auth.guard';
import { AuthService } from './auth/auth.service';
import { AiService } from './ai/ai.service';
import { HealthController } from './health.controller';
import { Customer } from './tickets/customer.entity';
import { Membership } from './tickets/membership.entity';
import { Organization } from './tickets/organization.entity';
import { TicketMessage } from './tickets/ticket-message.entity';
import { Ticket } from './tickets/ticket.entity';
import { TicketsController } from './tickets/tickets.controller';
import { PublicTicketsController } from './tickets/public-tickets.controller';
import { TicketsService } from './tickets/tickets.service';
import { User } from './users/user.entity';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRoot({ type: 'postgres', url: process.env.DATABASE_URL, autoLoadEntities: true, synchronize: process.env.NODE_ENV !== 'production' }),
    TypeOrmModule.forFeature([User, Organization, Membership, Customer, Ticket, TicketMessage])
  ],
  controllers: [HealthController, AuthController, TicketsController, PublicTicketsController],
  providers: [AuthService, AuthGuard, TicketsService, AiService]
})
export class AppModule {}
