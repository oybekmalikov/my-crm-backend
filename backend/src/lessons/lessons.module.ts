import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { LessonsService } from './lessons.service';
import { LessonsController } from './lessons.controller';
import { Lesson, LessonSchema } from './entities/lesson.entity';
import { GroupStudent, GroupStudentSchema } from '../group-students/entities/group-student.entity';
import { Attendance, AttendanceSchema } from '../attendance/entities/attendance.entity';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Lesson.name, schema: LessonSchema },
      { name: GroupStudent.name, schema: GroupStudentSchema },
      { name: Attendance.name, schema: AttendanceSchema },
    ]),
  ],
  controllers: [LessonsController],
  providers: [LessonsService],
})
export class LessonsModule {}
