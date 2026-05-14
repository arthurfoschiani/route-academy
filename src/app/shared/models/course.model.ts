export type CourseLevel = 'beginner' | 'intermediate' | 'advanced';
export type CourseCategory = 'routing' | 'state' | 'forms' | 'rxjs' | 'testing' | 'performance';

export interface Lesson {
  id: string;
  courseId: string;
  order: number;
  title: string;
  duration: string;
  description: string;
  videoUrl: string;
  completed?: boolean;
}

export interface Course {
  id: string;
  slug: string;
  title: string;
  description: string;
  longDescription: string;
  instructor: string;
  instructorAvatar: string;
  level: CourseLevel;
  category: CourseCategory;
  duration: string;
  lessonsCount: number;
  studentsCount: number;
  rating: number;
  tags: string[];
  thumbnail: string;
  price: number;
  enrolled?: boolean;
  progress?: number;
  lessons?: Lesson[];
  createdAt: string;
}
