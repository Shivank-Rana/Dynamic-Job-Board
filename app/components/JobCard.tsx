import { Job } from '../types/Job';

interface JobCardProps {
  job: Job;
  index?: number;
}

const roleTypeBadgeClass: Record<string, string> = {
  'Full-time': 'badge-fulltime',
  'Part-time': 'badge-parttime',
  'Internship': 'badge-internship',
  'Contract': 'badge-contract',
  'Remote': 'badge-remote',
};

export default function JobCard({ job, index = 0 }: JobCardProps) {
  const badgeClass = roleTypeBadgeClass[job.roleType] ?? 'badge-fulltime';

  return (
    <article
      className={`glass-card rounded-2xl p-6 cursor-pointer group job-card-animate ${job.featured ? 'featured-card' : ''}`}
      style={{
        animationDelay: `${index * 60}ms`,
        animationFillMode: 'both',
      }}
    >
      {/* Header row */}
      <div className="flex items-start justify-between gap-4 mb-4">
        <div className="flex items-start gap-3 min-w-0">
          {job.featured && (
            <div className="mt-1 flex-shrink-0">
              <span className="accent-dot" />
            </div>
          )}
          <div className="min-w-0">
            <h3
              className="text-base font-semibold leading-tight mb-1 truncate group-hover:text-[var(--accent)] transition-colors duration-200"
              style={{ fontFamily: 'var(--font-display)', color: 'var(--text-primary)' }}
            >
              {job.title}
            </h3>
            <p className="text-sm" style={{ color: 'var(--text-secondary)', fontFamily: 'var(--font-body)' }}>
              {job.department}
            </p>
          </div>
        </div>

        <span
          className={`flex-shrink-0 text-xs font-medium px-2.5 py-1 rounded-full ${badgeClass}`}
          style={{ fontFamily: 'var(--font-mono)', whiteSpace: 'nowrap' }}
        >
          {job.roleType}
        </span>
      </div>

      {/* Description */}
      <p
        className="text-sm leading-relaxed mb-4 line-clamp-2"
        style={{ color: 'var(--text-secondary)' }}
      >
        {job.description}
      </p>

      {/* Tags */}
      <div className="flex flex-wrap gap-1.5 mb-4">
        {job.tags.map((tag) => (
          <span
            key={tag}
            className="text-xs px-2 py-0.5 rounded-md"
            style={{
              background: 'var(--tag-bg)',
              color: 'var(--tag-text)',
              fontFamily: 'var(--font-mono)',
              fontSize: '11px',
            }}
          >
            {tag}
          </span>
        ))}
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between pt-4" style={{ borderTop: '1px solid var(--border-color)' }}>
        <div className="flex items-center gap-4">
          {/* Location */}
          <div className="flex items-center gap-1.5">
            <svg width="13" height="13" viewBox="0 0 16 16" fill="none" style={{ color: 'var(--text-muted)', flexShrink: 0 }}>
              <path d="M8 1.5C5.51 1.5 3.5 3.51 3.5 6c0 3.75 4.5 8.5 4.5 8.5s4.5-4.75 4.5-8.5C12.5 3.51 10.49 1.5 8 1.5Zm0 6.25a1.75 1.75 0 1 1 0-3.5 1.75 1.75 0 0 1 0 3.5Z" fill="currentColor"/>
            </svg>
            <span className="text-xs" style={{ color: 'var(--text-muted)' }}>{job.location}</span>
          </div>

          {/* Posted */}
          <div className="flex items-center gap-1.5">
            <svg width="13" height="13" viewBox="0 0 16 16" fill="none" style={{ color: 'var(--text-muted)', flexShrink: 0 }}>
              <path d="M8 1.5a6.5 6.5 0 1 0 0 13A6.5 6.5 0 0 0 8 1.5Zm0 1.5a5 5 0 1 1 0 10A5 5 0 0 1 8 3Zm.75 2.25h-1.5v3.44l2.28 2.28 1.06-1.06-1.84-1.84V5.25Z" fill="currentColor"/>
            </svg>
            <span className="text-xs" style={{ color: 'var(--text-muted)' }}>{job.postedAt}</span>
          </div>
        </div>

        {/* Salary */}
        {job.salary && (
          <span
            className="text-xs font-semibold"
            style={{ color: 'var(--accent)', fontFamily: 'var(--font-mono)' }}
          >
            {job.salary}
          </span>
        )}
      </div>

      {/* Apply button — appears on hover */}
      <div className="mt-4 overflow-hidden" style={{ maxHeight: 0 }}>
        {/* Intentionally empty — apply CTA handled via card click */}
      </div>
    </article>
  );
}
