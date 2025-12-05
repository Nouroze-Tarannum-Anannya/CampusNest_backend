import {
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Body,
  UsePipes,
  ValidationPipe,
  UseInterceptors,
  UploadedFile,
  Patch,
  Delete,
  UseGuards,
  Res,
  Req,
} from '@nestjs/common';
import { AdminService } from './admin.service';
import { AdminDto, UpdateStatusDto } from './admin.dto';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage, MulterError } from 'multer';
import { AdminGuard } from './admin.guard';
import { Response } from 'express';

@Controller('admin')
export class AdminController {
  constructor(private readonly adminService: AdminService) {}


  @Get()
  getAdmin(): string {
    return this.adminService.getAdmin();
  }

  // @Get('/:id')
  // getAdminById(@Param('id', ParseIntPipe) adminId: number): string {
  //   return this.adminService.getAdminbyId(adminId);
  // }

  @Post('create')
  @UsePipes(new ValidationPipe())
  @UseInterceptors(
    FileInterceptor('file', {
      fileFilter: (req, file, cb) => {
        if (file.originalname.match(/\.(pdf)$/i)) {
          cb(null, true);
        } 
        else {
          cb(new MulterError('LIMIT_UNEXPECTED_FILE', 'Accepts Only PDF'), false);
        }
      },
      limits: { fileSize: 1048576*10 }, // 10MB
      storage: diskStorage({
        destination: './uploads',
        filename: function (req, file, cb) {
          cb(null, Date.now() + '-' + file.originalname);
        },
      }),
    }),
  )
  createAdmin(
    @Body() adminDto: AdminDto,
    @UploadedFile() file: Express.Multer.File) 
    {
    adminDto.acCalendar = file.filename;
    return this.adminService.createAdmin(adminDto);
    }

    @Get('allAdmin')
    getAllAdmin(){
      return this.adminService.getAllAdmin();
    }

    @Get('profile')
    @UseGuards(AdminGuard)
    getProfile(@Req() req) {
    const id: string = req.user.id;
    return this.adminService.getProfile(id);
    }

    @Patch(':id/status')
    updateStatus(
    @Param('id') id: number,
    @Body() updateStatusDto: UpdateStatusDto) {
    return this.adminService.updateStatus(id, updateStatusDto);
    }

    @Get('inactive')
    getInactiveAdmins() {
      return this.adminService.getInactiveAdmins();
    }

    @UseGuards(AdminGuard)
    @Get('older-than/:age')
    getUsersOlderThan(@Param('age') age: number) {
      return this.adminService.getUsersOlderThan(Number(age));
    }

    @Delete('delete/:id')
    deleteAdmin(@Param("id",ParseIntPipe) id: number){
      this.adminService.deleteAdmin(id)
      return { message: 'Admin deleted successfully' };
    }


    @Post('login')
    async signIn(@Body() signInDto: Record<string, any>,@Res({ passthrough: true }) res: Response):Promise<{message:string,token:string}> {
    const {token} = await this.adminService.signIn(signInDto.email, signInDto.password);
    const maxAge = 1000 * 60 * 60 * 24;

    res.cookie('jwt', token, {
      httpOnly: true,
      secure: false, // set to true in production with HTTPS
      sameSite: 'strict',
      maxAge: maxAge, // 1 day
    }); 
    return{message:"Login success",token}

    }
    

    @Post('sendCode')
    sendMail(@Body("email") email : string){
      return this.adminService.sendMail(email);
    }






    
}