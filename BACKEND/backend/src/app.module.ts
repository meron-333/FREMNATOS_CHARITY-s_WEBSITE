import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ContactModule } from './contact/contact.module';
import { ProjectsModule } from './projects/projects.module';
import { NewsEventsModule } from './news-events/news-events.module';
import { GalleryModule } from './gallery/gallery.module';
import { DonationsModule } from './donations/donations.module';
import { ProgramsModule } from './programs/programs.module';
import { AuthModule } from './auth/auth.module';
import { databaseConfig } from './config/database.config';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    TypeOrmModule.forRoot(databaseConfig),
    ContactModule,
    ProjectsModule,
    NewsEventsModule,
    GalleryModule,
    DonationsModule,
    ProgramsModule,
    AuthModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
