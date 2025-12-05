import { Entity, Column, OneToOne, CreateDateColumn, PrimaryColumn, BeforeInsert } from 'typeorm';
import { v4 as uuidv4 } from 'uuid';
import { Exclude } from 'class-transformer';
import { AdminEntity } from './admin.entity';

@Entity('users')
export class User {
  @PrimaryColumn('uuid')
  id: string;

  @Column({ unique: true })
  email: string;

  @Column()
  @Exclude()
  password: string;

  @Column()
  role: 'admin';

  @OneToOne(() => AdminEntity, (admin) => admin.user, {
    cascade: true,
    eager: true,
  })
  admin: AdminEntity;

  @BeforeInsert()
  generateId() {
    if (!this.id) {
      this.id = uuidv4();
    }
  }
}