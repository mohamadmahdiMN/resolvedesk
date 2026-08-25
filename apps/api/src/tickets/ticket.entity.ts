import { Column, CreateDateColumn, Entity, Index, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';

export type TicketStatus = 'open' | 'in_progress' | 'resolved';
export type TicketPriority = 'high' | 'medium' | 'low';

@Entity('tickets')
@Index(['organizationId', 'status'])
export class Ticket {
  @PrimaryGeneratedColumn('uuid') id!: string;
  @Column({ name: 'organization_id', type: 'uuid' }) organizationId!: string;
  @Column({ length: 180 }) subject!: string;
  @Column({ name: 'customer_id', type: 'uuid' }) customerId!: string;
  @Column({ default: 'open' }) status!: TicketStatus;
  @Column({ default: 'medium' }) priority!: TicketPriority;
  @Column({ nullable: true, length: 80 }) category?: string;
  @Column({ name: 'assignee_id', type: 'uuid', nullable: true }) assigneeId?: string;
  @CreateDateColumn({ name: 'created_at' }) createdAt!: Date;
  @UpdateDateColumn({ name: 'updated_at' }) updatedAt!: Date;
}
