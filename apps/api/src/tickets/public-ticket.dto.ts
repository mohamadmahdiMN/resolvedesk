import { IsEmail, IsIn, IsOptional, IsString, MaxLength } from 'class-validator';
import type { TicketPriority } from './ticket.entity';
export class PublicTicketDto { @IsString() @MaxLength(180) subject!: string; @IsString() @MaxLength(120) customerName!: string; @IsEmail() @MaxLength(180) customerEmail!: string; @IsString() @MaxLength(5000) message!: string; @IsOptional() @IsIn(['high', 'medium', 'low']) priority?: TicketPriority; }
