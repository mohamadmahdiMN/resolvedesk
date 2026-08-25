import { Column, CreateDateColumn, Entity, Index, PrimaryGeneratedColumn } from 'typeorm';
@Entity('customers')
@Index(['organizationId', 'email'], { unique: true })
export class Customer { @PrimaryGeneratedColumn('uuid') id!: string; @Column({ name: 'organization_id', type: 'uuid' }) organizationId!: string; @Column({ length: 120 }) name!: string; @Column({ length: 180 }) email!: string; @CreateDateColumn({ name: 'created_at' }) createdAt!: Date; }
