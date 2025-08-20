import { Test, TestingModule } from '@nestjs/testing';
import { CoursePackageService } from './course-package.service';

describe('CoursePackageService', () => {
  let service: CoursePackageService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [CoursePackageService],
    }).compile();

    service = module.get<CoursePackageService>(CoursePackageService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
