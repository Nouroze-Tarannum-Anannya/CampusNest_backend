import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AdminModule } from './Admin/admin.module';
import { TeacherModule } from './Teacher/teacher.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true, 
    }),
    
    TypeOrmModule.forRoot({
      type: 'postgres',
      
      url: process.env.DATABASE_URL,

      autoLoadEntities: true, 
      
    
      synchronize:true, 

      ssl: {
        rejectUnauthorized: false, 
      },
    }),
    
    AdminModule, 
    TeacherModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
