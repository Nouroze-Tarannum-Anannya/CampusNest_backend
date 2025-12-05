import { Module } from "@nestjs/common";
import { AdminController } from "./admin.controller";
import { AdminService } from "./admin.service";
import { TypeOrmModule } from "@nestjs/typeorm";
import { AdminEntity } from "./admin.entity";
import { User } from "./user.entity";
import { JwtModule } from "@nestjs/jwt";
import { CourseDetailsController } from "./course-details.controller";
import { CourseDetailsEntity } from "./course-details.entity";
import { CourseDetailsService } from "./course-details.service";
import { MailerModule } from "@nestjs-modules/mailer";

@Module({
    imports:[TypeOrmModule.forFeature([AdminEntity,User,CourseDetailsEntity]),
    JwtModule.register({
      global: true,
      secret: "very-weak-encryption-JWT-01628261166",
      signOptions: { expiresIn: '1d' },
    }),
    MailerModule.forRoot({
      transport: {
        host: "smtp.gmail.com",
        port: 587,
        secure: false,
        auth: {
          user: "campusnest.project@gmail.com",
          pass: "djxygngogtrndnwj",
        },
      },
      defaults: {
        from: `"No Reply" <campusnest.project@gmail.com>`,
      },
    }),
  ],
    controllers:[AdminController,CourseDetailsController],
    providers:[AdminService,CourseDetailsService]
})

export class AdminModule{}