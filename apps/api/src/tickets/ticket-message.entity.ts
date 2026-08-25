import { Column, CreateDateColumn, Entity, Index, PrimaryGeneratedColumn } from 'typeorm';
@Entity('ticket_messages')
@Index(['ticketId', 'createdAt'])
export class TicketMessage { @PrimaryGeneratedColumn('uuid') id!: string; @Column({ name: 'ticket_id', type: 'uuid' }) ticketId!: string; @Column({ name: 'author_id', type: 'uuid', nullable: true }) authorId?: string; @Column({ type: 'text' }) body!: string; @Column({ name: 'is_internal', default: false }) isInternal!: boolean; @CreateDateColumn({ name: 'created_at' }) createdAt!: Date; }
