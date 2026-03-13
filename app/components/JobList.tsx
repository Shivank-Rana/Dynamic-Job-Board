'use client';

import { useState, useMemo } from 'react';
import { Job, Department, RoleType } from '../types/Job';
import JobCard from './JobCard';
import FilterMenu from './FilterMenu';

interface Filters {
  departments: Department[];
  roleTypes: RoleType[];
  search: string;
}

interface JobListProps {
  jobs: Job[];
}

export default function JobList({ jobs }: JobListProps) {
  const [filters, setFilters] = useState<Filters>({
    departments: [],
    roleTypes: [],
    search: '',
  });

  const [sortBy, setSortBy] = useState<'default' | 'recent'>('default');
  const [showFilters, setShowFilters] = useState(false);

  const filteredJobs = useMemo(() => {
    let result = [...jobs];

    if (filters.departments.length > 0) {
      result = result.filter((j) => filters.departments.includes(j.department));
    }

    if (filters.roleTypes.length > 0) {
      result = result.filter((j) => filters.roleTypes.includes(j.roleType));
    }

    if (filters.search.trim()) {
      const q = filters.search.toLowerCase();
      result = result.filter(
        (j) =>
          j.title.toLowerCase().includes(q) ||
          j.department.toLowerCase().includes(q) ||
          j.location.toLowerCase().includes(q) ||
          j.tags.some((t) => t.toLowerCase().includes(q)) ||
          j.description.toLowerCase().includes(q)
      );
    }

    // Featured first by default
    if (sortBy === 'default') {
      result.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
    }

    return result;
  }, [jobs, filters, sortBy]);

  const activeFilterCount =
    filters.departments.length + filters.roleTypes.length + (filters.search ? 1 : 0);

  return (
    <div className="flex flex-col lg:flex-row gap-8 relative z-10">
      {/* Sidebar filters — desktop */}
      <aside className="hidden lg:block w-56 xl:w-64 flex-shrink-0">
        <div
          className="glass-card rounded-2xl p-5 sticky top-8"
          style={{ maxHeight: 'calc(100vh - 64px)', overflowY: 'auto' }}
        >
          <FilterMenu
            filters={filters}
            onFiltersChange={setFilters}
            totalJobs={jobs.length}
            filteredCount={filteredJobs.length}
          />
        </div>
      </aside>

      {/* Main content */}
      <div className="flex-1 min-w-0">
        {/* Toolbar */}
        <div className="flex items-center justify-between mb-6 gap-4">
          {/* Mobile filter toggle */}
          <button
            className="lg:hidden filter-chip flex items-center gap-2 px-4 py-2 rounded-xl text-sm"
            onClick={() => setShowFilters(!showFilters)}
          >
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
              <path d="M1.5 3h13M4 8h8M6.5 13h3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
            Filters
            {activeFilterCount > 0 && (
              <span
                className="w-5 h-5 text-xs rounded-full flex items-center justify-center text-white font-bold"
                style={{ background: 'var(--accent)' }}
              >
                {activeFilterCount}
              </span>
            )}
          </button>

          <div className="flex items-center gap-3 ml-auto">
            <span className="text-sm hidden sm:block" style={{ color: 'var(--text-muted)' }}>Sort:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as 'default' | 'recent')}
              className="search-input text-sm rounded-xl px-3 py-2 pr-8 cursor-pointer appearance-none"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg width='10' height='6' viewBox='0 0 10 6' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M1 1l4 4 4-4' stroke='%23999' strokeWidth='1.5' strokeLinecap='round' strokeLinejoin='round'/%3E%3C/svg%3E")`,
                backgroundRepeat: 'no-repeat',
                backgroundPosition: 'right 12px center',
              }}
            >
              <option value="default">Featured first</option>
              <option value="recent">Most recent</option>
            </select>
          </div>
        </div>

        {/* Mobile filter panel */}
        {showFilters && (
          <div className="lg:hidden glass-card rounded-2xl p-5 mb-6">
            <FilterMenu
              filters={filters}
              onFiltersChange={setFilters}
              totalJobs={jobs.length}
              filteredCount={filteredJobs.length}
            />
          </div>
        )}

        {/* Job grid */}
        {filteredJobs.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-2 2xl:grid-cols-3 gap-4">
            {filteredJobs.map((job, i) => (
              <JobCard key={job.id} job={job} index={i} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <div className="float-anim text-5xl mb-4">🔍</div>
            <h3
              className="text-xl font-semibold mb-2"
              style={{ fontFamily: 'var(--font-display)', color: 'var(--text-primary)' }}
            >
              No roles found
            </h3>
            <p className="text-sm mb-6" style={{ color: 'var(--text-secondary)', maxWidth: '280px' }}>
              Try adjusting your filters or search term to see more opportunities.
            </p>
            <button
              onClick={() => setFilters({ departments: [], roleTypes: [], search: '' })}
              className="filter-chip active px-5 py-2 rounded-xl text-sm font-medium"
            >
              Clear filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
