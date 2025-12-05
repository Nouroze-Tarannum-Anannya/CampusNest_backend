import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CourseDetailsEntity } from './course-details.entity';
import { CreateCourseDetailsDto } from './create-course-details.dto';
import { AdminEntity } from './admin.entity';

@Injectable()
export class CourseDetailsService {
  constructor(
    @InjectRepository(CourseDetailsEntity)
    private readonly courseRepository: Repository<CourseDetailsEntity>,
    @InjectRepository(AdminEntity) 
    private readonly adminRepository:Repository<AdminEntity>
  ) {}

//   ------------------------------------- Create Course ------------------------------------
  async createCourse(createCourseDetailsDto: CreateCourseDetailsDto, userId: string) {
    const admin = await this.adminRepository.findOne({
      where: { user: { id: userId } },
      select: ['id'],
    });
    if (!admin) {
      throw new BadRequestException('Course not found for the authenticated user.');
    }
    const course = this.courseRepository.create({
      ...createCourseDetailsDto,
      admin: { id: admin.id } as AdminEntity,
    });

    return await this.courseRepository.save(course);
  }

// ---------------------------------------- Get All course -----------------------------------
  async getAllCourses() {
    return await this.courseRepository.find();
  }

//   -------------------------------------- Get course by id -------------------------------
  async getCourseById(id: number) {
    const course = await this.courseRepository.findOne({ where: { id } });
    if (!course) {
      throw new NotFoundException(`Course with ID ${id} not found`);
    }
    return course;
  }

//   ------------------------------------------- Update Course ------------------------------

  async updateCourse(id: number, dto: Partial<CreateCourseDetailsDto>) {
    const course = await this.getCourseById(id);
    Object.assign(course, dto);
    return await this.courseRepository.save(course);
  }


// ---------------------------------------------- Delete Course -----------------------------
  async deleteCourse(id: number) {
    const result = await this.courseRepository.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException(`Course with ID ${id} not found`);
    }
    return { message: 'Course deleted successfully' };
  }



}
