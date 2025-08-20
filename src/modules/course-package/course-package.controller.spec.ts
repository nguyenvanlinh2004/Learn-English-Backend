import { Test, TestingModule } from '@nestjs/testing';
import { CoursePackageController } from './course-package.controller';

describe('CoursePackageController', () => {
  let controller: CoursePackageController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [CoursePackageController],
    }).compile();

    controller = module.get<CoursePackageController>(CoursePackageController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
