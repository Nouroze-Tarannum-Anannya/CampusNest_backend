import { BadRequestException, Injectable, NotFoundException } from "@nestjs/common";
import { AdminDto, UpdateStatusDto } from "./admin.dto";
import { InjectRepository } from "@nestjs/typeorm";
import { MoreThan, Repository } from "typeorm";
import { AdminEntity, AdminStatus } from "./admin.entity";
import { User } from "./user.entity";
import * as bcrypt from 'bcrypt';
import { JwtService } from "@nestjs/jwt";
import { MailerService } from "@nestjs-modules/mailer";

@Injectable()
export class AdminService{

    constructor(
        private readonly jwtService: JwtService,
        @InjectRepository(AdminEntity) private adminRepository:Repository<AdminEntity>, 
        @InjectRepository(User)private readonly userRepository: Repository<User>,
        private readonly mailerService: MailerService,
    ){}


    // ---------------------------------- Create Admin ------------------------------------------
    async createAdmin(adminDto:AdminDto){

    const salt = await bcrypt.genSalt();
    const hashedPassword = await bcrypt.hash(adminDto.password, salt);

    const user = this.userRepository.create({
      email: adminDto.email,
      password: hashedPassword,
      role: 'admin',
    });

    const savedUser = await this.userRepository.save(user);

    const admin = this.adminRepository.create({
      fullname: adminDto.fullname,
      username: adminDto.username,
      phone: adminDto.phone,
      age: adminDto.age,
      acCalendar: adminDto.acCalendar,
      user: savedUser,
    });

    const savedAdmin = await this.adminRepository.save(admin);

    return savedAdmin;
    }


    // ---------------------------------- Login Admin --------------------------------------------

    async signIn(email: string,
    password: string,): Promise<{ token: string }> {

    if (!email || !password) {
      throw new BadRequestException('Email and password are required');
    }

    const user = await this.userRepository.findOne({
      where: { email },
      select: ['id', 'email', 'password', 'role'],
    });

    if (!user || !(await bcrypt.compare(password, user.password))) {
      throw new BadRequestException({
        statusCode: 401,
        message: 'Invalid email or password',
      });
        }

    const payload = { id: user.id, role: user.role };
    const token = await this.jwtService.signAsync(payload);

    return{token};
    }


    // --------------------------------- Get All Admin -------------------------------------------
    getAllAdmin(){
        return this.adminRepository.find()
    }

    // ---------------------------------- Update Admin Status -------------------------------------
    async updateStatus(id:number,updateStatusDto:UpdateStatusDto){
        const admin = await this.adminRepository.findOne({where:{id}})

        if(!admin){
            throw new NotFoundException("Admin with Id ${id} not found");
        }

        admin.status = updateStatusDto.status;
        return await this.adminRepository.save(admin)
    }

    // ----------------------------------- Get inactive Admins --------------------------------------

    async getInactiveAdmins() {
        return await this.adminRepository.find({
            where: { status: AdminStatus.INACTIVE },
    })

    }


    // ----------------------------------- Get Admin based on Age ----------------------------------

    async getUsersOlderThan(age: number) {
        return await this.adminRepository.find({
        where: {age: MoreThan(age),},
        });
    }

    // ---------------------------------- Delete Admin ---------------------------------------------


    deleteAdmin(id: number){
        const result = this.adminRepository.delete(id);
     
    }



    // --------------------------------- Mailer -------------------------------------------

    async sendMail(email:string) {
    

    const code = Math.floor(10000 + Math.random() * 90000).toString(); // 5 digit


    await this.mailerService.sendMail({
      to: email,
      from: `"CampusNest" <campusnest.project@gmail.com>`,
      subject: 'Password Reset Code 🔐',
      text: `Reset code is:${code} `,
    });

    return { message: 'Password reset code sent' };
  }


  //-------------------------------- Admin Profile ---------------------------
  async getProfile(userId: string) {
    const user = await this.userRepository.findOne({
      where: { id: userId },
      relations: ['admin']
    });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    return user;
  } 







  // -----------------------------------------------------------------------------------------
    getAdmin():string{
        return "Admin Service Running";
    }

    getAdminbyId(AdminId:number):string{
        return "Admin Id:" + AdminId;
    }


    
   

}