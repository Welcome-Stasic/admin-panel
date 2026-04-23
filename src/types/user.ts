export type Direction = 0 | 1 | 2;
export type Course = 1 | 2 | 3 | 4;
export type UserRole = 0 | 1 | 2;
export type Project = 0 | 1;

export type UserDto = {
  id: string;
  username: string;
  email: string;
  name: string;
  surname: string;
  patronymic?: string | null;
  description?: string | null;
  telegramLink: string;
  portfolioLink: string;
  isSubscribedToNotifications: boolean;
  age?: number | null;
  directions: Direction[];
  course: Course;
  project: Project;
  group?: string | null;
  phoneNumber?: string | null;
  skills: string[];
  userRole: UserRole;
  avatarUrl?: string | null;
};

export type UserTableRow = {
  id: string;
  fio: string;
  username: string;
  project: string;
  badges: string[];
  age: number | null;
  telegramLink: string;
};

export type UserFormValues = {
  username: string;
  email: string;
  name: string;
  surname: string;
  patronymic: string;
  password: string;
  description: string;
  telegramLink: string;
  portfolioLink: string;
  isSubscribedToNotifications: boolean;
  age: number | null;
  directions: Direction[];
  course: Course;
  project: Project;
  skills: string[];
  userRole: UserRole;
  avatarUrl: string;
};

export type UsersFilters = {
  projects: Project[];
  courses: Course[];
  directions: Direction[];
};

export type RegisterUserDto = {
  username: string;
  email: string;
  password: string;
  name: string;
  surname: string;
  patronymic: string;
  description: string;
  telegramLink: string;
  portfolioLink: string;
  isSubscribedToNotifications: boolean;
  age: number | null;
  directions: Direction[];
  course: Course;
  project: Project;
  group?: string | null;
  phoneNumber?: string | null;
  skills: string[];
};

export type RequiredUserField =
  | "username"
  | "email"
  | "password"
  | "name"
  | "surname"
  | "portfolioLink"
  | "telegramLink";

export type UserFormErrors = Partial<Record<RequiredUserField, string>>;
