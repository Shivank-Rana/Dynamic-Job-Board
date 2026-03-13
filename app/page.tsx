import { jobs } from './data/jobs';
import JobList from './components/JobList';
import DarkModeToggle from './components/DarkModeToggle';

// Department stats for header
function getDeptStats(jobs: typeof import('./data/jobs').jobs) {
  const depts = new Set(jobs.map((j) => j.department)).size;
  const locs = new Set(jobs.map((j) => j.location)).size;
  return { depts, locs };
}

export default function HomePage() {
  const { depts, locs } = getDeptStats(jobs);

  return (
    <div className="min-h-screen relative" style={{ background: 'var(--bg-primary)' }}>
      {/* Decorative background blobs */}
      <div
        aria-hidden="true"
        className="fixed top-0 right-0 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(200,98,42,0.06) 0%, transparent 70%)',
          transform: 'translate(30%, -30%)',
        }}
      />
      <div
        aria-hidden="true"
        className="fixed bottom-0 left-0 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(200,98,42,0.04) 0%, transparent 70%)',
          transform: 'translate(-30%, 30%)',
        }}
      />

      {/* Header */}
      <header className="header-gradient sticky top-0 z-50">
        <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          {/* Logo */}
          <div className="flex items-center gap-3 flex-shrink-0">
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center text-white text-sm font-black"
              style={{
                background: 'var(--accent)',
                fontFamily: 'var(--font-display)',
                boxShadow: '0 2px 8px var(--accent-glow)',
              }}
            >
              H
            </div>
            <span
              className="text-lg font-bold tracking-tight hidden sm:block"
              style={{ fontFamily: 'var(--font-display)', color: 'var(--text-primary)' }}
            >
              Horizon
            </span>
          </div>

          {/* Nav */}
          <nav className="hidden md:flex items-center gap-6">
            {['Jobs', 'Companies', 'Salary', 'Blog'].map((item) => (
              <a
                key={item}
                href="#"
                className="text-sm transition-colors duration-150 hover:text-[var(--accent)]"
                style={{ color: item === 'Jobs' ? 'var(--accent)' : 'var(--text-secondary)' }}
              >
                {item}
              </a>
            ))}
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-4">
            <DarkModeToggle />
            <a
              href="#"
              className="hidden sm:inline-flex items-center gap-2 text-sm px-4 py-2 rounded-xl font-medium transition-all duration-200 hover:opacity-80"
              style={{
                background: 'var(--accent)',
                color: 'white',
                boxShadow: '0 2px 8px var(--accent-glow)',
                fontFamily: 'var(--font-display)',
              }}
            >
              Post a Job
            </a>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-14">
          {/* Eyebrow */}
          <div className="flex items-center gap-2 mb-5">
            <span className="accent-dot" />
            <span
              className="text-xs font-semibold uppercase tracking-widest"
              style={{ color: 'var(--accent)', fontFamily: 'var(--font-mono)' }}
            >
              {jobs.length} open positions
            </span>
          </div>

          {/* Headline */}
          <h1
            className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold leading-none tracking-tight mb-5"
            style={{ fontFamily: 'var(--font-display)', color: 'var(--text-primary)', maxWidth: '800px' }}
          >
            Find your next
            <br />
            <span style={{ color: 'var(--accent)' }}>great role.</span>
          </h1>

          <p className="text-lg mb-10" style={{ color: 'var(--text-secondary)', maxWidth: '480px' }}>
            Discover exceptional opportunities across {depts} departments in {locs} locations — from remote-first teams to global offices.
          </p>

          {/* Stats */}
          <div className="flex flex-wrap gap-6">
            {[
              { label: 'Open roles', value: jobs.length },
              { label: 'Departments', value: depts },
              { label: 'Locations', value: locs },
              { label: 'Companies', value: '40+' },
            ].map(({ label, value }) => (
              <div key={label}>
                <div
                  className="text-2xl font-bold"
                  style={{ fontFamily: 'var(--font-display)', color: 'var(--text-primary)' }}
                >
                  {value}
                </div>
                <div className="text-xs uppercase tracking-widest" style={{ color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
                  {label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Divider */}
      <div style={{ borderTop: '1px solid var(--border-color)' }} />

      {/* Job board */}
      <main className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <JobList jobs={jobs} />
      </main>

      {/* Footer */}
      <footer
        className="mt-20"
        style={{
          borderTop: '1px solid var(--border-color)',
          background: 'var(--bg-secondary)',
        }}
      >
        <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div
                className="w-6 h-6 rounded-md flex items-center justify-center text-white text-xs font-black"
                style={{ background: 'var(--accent)', fontFamily: 'var(--font-display)' }}
              >
                H
              </div>
              <span className="text-sm font-semibold" style={{ fontFamily: 'var(--font-display)', color: 'var(--text-primary)' }}>
                Horizon Jobs
              </span>
            </div>
            <p className="text-xs" style={{ color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
              © 2025 Horizon. Connecting talent with opportunity.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
