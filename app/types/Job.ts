export type RoleType = 'Full-time' | 'Part-time' | 'Internship' | 'Contract' | 'Remote';

export type Department =
  | 'Engineering'
  | 'Design'
  | 'Product'
  | 'Marketing'
  | 'Sales'
  | 'Operations'
  | 'Finance'
  | 'People & Culture';

export interface Job {
  id: string;
  title: string;
  department: Department;
  location: string;
  roleType: RoleType;
  salary?: string;
  postedAt: string;
  description: string;
  tags: string[];
  featured?: boolean;
}
