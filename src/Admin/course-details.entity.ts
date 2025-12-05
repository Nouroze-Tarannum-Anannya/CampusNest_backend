import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne } from 'typeorm';
import { AdminEntity } from './admin.entity';

@Entity()
export class CourseDetailsEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 100 })
  courseName: string;

  @Column({ length: 50 })
  courseCode: string;

  @Column({ type: 'text', nullable: true })
  description?: string;

  @Column('int')
  credit: number;

  @CreateDateColumn()
  createdAt: Date;

  // Many courses belong to one Admin
  @ManyToOne(() => AdminEntity, admin => admin.courses)
  admin: AdminEntity;
}
