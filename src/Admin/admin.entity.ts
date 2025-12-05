import { BeforeInsert, Column, Entity, JoinColumn, OneToMany, OneToOne, PrimaryGeneratedColumn } from 'typeorm';
import { User } from './user.entity';
import { CourseDetailsEntity } from './course-details.entity';

export enum AdminStatus{
  ACTIVE = "active",
  INACTIVE = "inactive"
}

@Entity('admin')
export class AdminEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({length:100})
  fullname: string;

  @Column({unique:true})
  username:string;

  @Column()
  phone: string;

  @Column({type:"int",unsigned:true})
  age: number;

  @Column({ type: 'enum', enum: AdminStatus, default:AdminStatus.ACTIVE })
  status: AdminStatus;

  @Column({ nullable: true })
  acCalendar: string;
  
  @OneToOne(() => User, (user) => user.admin, {
    onDelete: 'CASCADE',
  })

  @JoinColumn()
  user: User;

   // One Admin can have multiple courses
  @OneToMany(() => CourseDetailsEntity, course => course.admin)
  courses: CourseDetailsEntity[];

}
