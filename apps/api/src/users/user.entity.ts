import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn('uuid') id!: string;
  @Column({ unique: true, length: 180 }) email!: string;
  @Column({ name: 'full_name', length: 120 }) fullName!: string;
  @Column({ name: 'password_hash', select: false }) passwordHash!: string;
  @CreateDateColumn({ name: 'created_at' }) createdAt!: Date;
}
