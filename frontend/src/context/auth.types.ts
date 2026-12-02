export type UserRole =
  | "MAIN_PLATFORM_ADMIN"
  | "UNIVERSITY_ADMIN"
  | "FACULTY_ADMIN"
  | "DEPARTMENT_ADMIN"
  | "LECTURER"
  | "STUDENT";

export type CurrentUser = {
  id: number;
  name: string;
  email: string;
  role: UserRole;
  status: string;
  universityId: number | null;
  facultyId: number | null;
  departmentId: number | null;
};

export type AuthContextValue = {
  user: CurrentUser | null;
  loading: boolean;
  authError: string | null;
  login: (email: string, password: string) => Promise<CurrentUser>;
  logout: () => Promise<void>;
  refreshUser: () => Promise<void>;
};
