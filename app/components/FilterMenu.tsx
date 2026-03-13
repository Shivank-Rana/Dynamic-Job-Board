'use client';

import { Department, RoleType } from '../types/Job';

interface Filters {
  departments: Department[];
  roleTypes: RoleType[];
  search: string;
}

interface FilterMenuProps {
  filters: Filters;
  onFiltersChange: (filters: Filters) => void;
  totalJobs: number;
  filteredCount: number;
}

const ALL_DEPARTMENTS: Department[] = [
  'Engineering', 'Design', 'Product', 'Marketing', 'Sales', 'Operations', 'Finance', 'People & Culture'
];

const ALL_ROLE_TYPES: RoleType[] = ['Full-time', 'Part-time', 'Internship', 'Contract', 'Remote'];

export default function FilterMenu({ filters, onFiltersChange, totalJobs, filteredCount }: FilterMenuProps) {
  const toggleDepartment = (dept: Department) => {
    const next = filters.departments.includes(dept)
      ? filters.departments.filter((d) => d !== dept)
      : [...filters.departments, dept];
    onFiltersChange({ ...filters, departments: next });
  };

  const toggleRoleType = (type: RoleType) => {
    const next = filters.roleTypes.includes(type)
      ? filters.roleTypes.filter((t) => t !== type)
      : [...filters.roleTypes, type];
    onFiltersChange({ ...filters, roleTypes: next });
  };

  const clearAll = () => {
    onFiltersChange({ departments: [], roleTypes: [], search: '' });
  };

  const hasActiveFilters = filters.departments.length > 0 || filters.roleTypes.length > 0 || filters.search;

  return (
    <aside className="w-full">
      {/* Search */}
      <div className="mb-6">
        <label
          htmlFor="search"
          className="block text-xs font-semibold uppercase tracking-widest mb-2"
          style={{ color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}
        >
          Search
        </label>
        <div className="relative">
          <svg
            className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
            width="14" height="14" viewBox="0 0 16 16" fill="none"
            style={{ color: 'var(--text-muted)' }}
          >
            <path d="M6.5 1.5a5 5 0 1 0 3.16 8.87l3.48 3.48 1.06-1.06-3.48-3.48A5 5 0 0 0 6.5 1.5Zm0 1.5a3.5 3.5 0 1 1 0 7 3.5 3.5 0 0 1 0-7Z" fill="currentColor"/>
          </svg>
          <input
            id="search"
            type="text"
            placeholder="Title, skill, keyword..."
            value={filters.search}
            onChange={(e) => onFiltersChange({ ...filters, search: e.target.value })}
            className="search-input w-full pl-9 pr-4 py-2.5 rounded-xl text-sm"
          />
        </div>
      </div>

      {/* Departments */}
      <div className="mb-6">
        <p
          className="text-xs font-semibold uppercase tracking-widest mb-3"
          style={{ color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}
        >
          Department
        </p>
        <div className="flex flex-col gap-1.5">
          {ALL_DEPARTMENTS.map((dept) => (
            <button
              key={dept}
              onClick={() => toggleDepartment(dept)}
              className={`filter-chip text-left text-sm px-3 py-2 rounded-xl ${
                filters.departments.includes(dept) ? 'active' : ''
              }`}
            >
              {dept}
            </button>
          ))}
        </div>
      </div>

      {/* Role Type */}
      <div className="mb-6">
        <p
          className="text-xs font-semibold uppercase tracking-widest mb-3"
          style={{ color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}
        >
          Role Type
        </p>
        <div className="flex flex-wrap gap-2">
          {ALL_ROLE_TYPES.map((type) => (
            <button
              key={type}
              onClick={() => toggleRoleType(type)}
              className={`filter-chip text-xs px-3 py-1.5 rounded-full ${
                filters.roleTypes.includes(type) ? 'active' : ''
              }`}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      {/* Results count + clear */}
      <div
        className="pt-4 flex items-center justify-between"
        style={{ borderTop: '1px solid var(--border-color)' }}
      >
        <span className="text-sm" style={{ color: 'var(--text-muted)' }}>
          <span style={{ color: 'var(--accent)', fontFamily: 'var(--font-mono)', fontWeight: 600 }}>
            {filteredCount}
          </span>{' '}
          of {totalJobs} roles
        </span>

        {hasActiveFilters && (
          <button
            onClick={clearAll}
            className="text-xs underline underline-offset-2 transition-colors duration-150 hover:opacity-70"
            style={{ color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)' }}
          >
            Clear all
          </button>
        )}
      </div>
    </aside>
  );
}
