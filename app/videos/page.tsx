import Link from 'next/link';

export default function VideoLibraryPage() {
  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <span
            className="pay-badge"
            style={{ color: '#FDE68A', borderColor: 'rgba(253, 230, 138, 0.4)' }}
          >
            EDUCATIONAL VIDEO LIBRARY
          </span>
          <h1>AOPSTSMA Educational Video Library</h1>
          <p className="lede">
            Official C.T. curriculum lectures, pedagogy demonstrations, and association briefings are coming soon.
          </p>
        </div>
      </section>

      <section className="section" style={{ backgroundColor: '#F8FAFC', minHeight: '55vh' }}>
        <div className="wrap" style={{ maxWidth: '720px', margin: '0 auto', textAlign: 'center' }}>
          <div
            style={{
              background: '#FFFFFF',
              border: '2px solid #0B2545',
              borderRadius: '18px',
              padding: '3rem 2rem',
              boxShadow: '0 12px 32px rgba(11, 37, 69, 0.08)',
            }}
          >
            <div style={{ fontSize: '3.2rem', marginBottom: '0.75rem' }}>🎬</div>
            <span
              style={{
                display: 'inline-block',
                background: '#FEF3C7',
                color: '#92400E',
                border: '1px solid #F59E0B',
                fontSize: '0.78rem',
                fontWeight: 900,
                padding: '0.3rem 1rem',
                borderRadius: '999px',
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                marginBottom: '0.85rem',
              }}
            >
              COMING SOON
            </span>
            <h2 style={{ fontSize: '1.65rem', color: '#0B2545', fontWeight: 900, marginBottom: '0.65rem' }}>
              Educational Video Clips Coming Soon
            </h2>
            <p style={{ fontSize: '0.95rem', color: '#475569', lineHeight: 1.7, marginBottom: '1.5rem' }}>
              Official recorded lectures, pedagogy modules, and C.T. examination guidance videos are currently under preparation and will be published inside the Student Portal soon.
            </p>
            <Link href="/students" className="btn btn--primary">
              🎓 Go to Student Portal &rarr;
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
