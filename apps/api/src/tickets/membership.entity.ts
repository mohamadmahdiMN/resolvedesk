import { Column, Entity, Index, PrimaryGeneratedColumn } from 'typeorm';
@Entity('memberships')
@Index(['organizationId', 'userId'], { unique: true })
export class Membership { @PrimaryGeneratedColumn('uuid') id!: string; @Column({ name: 'organization_id', type: 'uuid' }) organizationId!: string; @Column({ name: 'user_id', type: 'uuid' }) userId!: string; @Column({ default: 'agent', length: 20 }) role!: 'admin' | 'agent'; }
