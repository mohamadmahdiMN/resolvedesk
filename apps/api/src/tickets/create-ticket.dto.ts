import { IsBoolean, IsIn, IsOptional, IsString, MaxLength } from 'class-validator';
import type { TicketPriority, TicketStatus } from './ticket.entity';
export class CreateTicketDto { @IsString() organizationId!: string; @IsString() @MaxLength(180) subject!: string; @IsString() @MaxLength(120) customerName!: string; @IsString() @MaxLength(180) customerEmail!: string; @IsOptional() @IsString() @MaxLength(80) category?: string; @IsOptional() @IsIn(['high', 'medium', 'low']) priority?: TicketPriority; @IsOptional() @IsString() @MaxLength(5000) message?: string; }
export class UpdateTicketDto { @IsOptional() @IsIn(['open', 'in_progress', 'resolved']) status?: TicketStatus; @IsOptional() @IsIn(['high', 'medium', 'low']) priority?: TicketPriority; @IsOptional() @IsString() @MaxLength(80) category?: string; }
export class CreateMessageDto { @IsString() @MaxLength(5000) body!: string; @IsOptional() @IsBoolean() isInternal?: boolean; }
