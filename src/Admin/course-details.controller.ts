import { Controller, Get, Post, Patch, Delete, Param, Body, ParseIntPipe,Request, UseGuards } from '@nestjs/common';
import { CourseDetailsService } from './course-details.service';
import { CreateCourseDetailsDto } from './create-course-details.dto';
import { AdminGuard } from './admin.guard';

@Controller('admin/courses')
export class CourseDetailsController {
  adminService: any;
  constructor(private readonly courseService: CourseDetailsService) {}

  @Post("create")
  @UseGuards(AdminGuard)
  async createCourse(
    @Request() req,
    @Body() createCourseDetailsDto: CreateCourseDetailsDto,){

    return this.courseService.createCourse(createCourseDetailsDto, req.user.id);
  }

  @Get("allcourse")
  // @UseGuards(AdminGuard)
  getAllCourses() {
    return this.courseService.getAllCourses();
  }

  @Get('show/:id')
  // @UseGuards(AdminGuard)
  getCourseById(@Param('id', ParseIntPipe) id: number) {
    return this.courseService.getCourseById(id);
  }

  @Patch('update/:id')
  @UseGuards(AdminGuard)
  updateCourse(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: Partial<CreateCourseDetailsDto>,
  ) 
  {
    return this.courseService.updateCourse(id, dto);
  }

  @Delete('delete/:id')
  @UseGuards(AdminGuard)
  deleteCourse(@Param('id', ParseIntPipe) id: number) {
    this.courseService.deleteCourse(id);
    return { message: 'Course deleted successfully' }
  }


}
