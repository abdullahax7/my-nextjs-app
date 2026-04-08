import { supabaseAdmin } from '../lib/supabaseAdmin';
import Link from 'next/link';
import { updateStatusHtml } from './actions';

export const revalidate = 0;

export default async function AdminDashboard() {
  const [{ count: blogsCount }, { data: settings }] = await Promise.all([
    supabaseAdmin.from('blogs').select('*', { count: 'exact', head: true }),
    supabaseAdmin.from('settings').select('*').limit(1).single()
  ]);

  const statusHtml = settings?.status_html || '';



  return (
    <div>
      <h1 style={{ fontSize: '2.4rem', fontWeight: 800, marginBottom: '8px', color: '#fff' }}>Dashboard Overview</h1>
      <p style={{ color: 'var(--muted)', fontSize: '1.1rem', marginBottom: '48px' }}>Welcome to the Qazi.Host control center.</p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
        <div style={{ background: '#111218', padding: '32px', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.05)', boxShadow: '0 8px 32px rgba(0,0,0,0.2)' }}>
          <h3 style={{ fontSize: '1.1rem', color: 'var(--muted)', fontWeight: 600, textTransform: 'uppercase', marginBottom: '16px' }}>Total Blog Posts</h3>
          <div style={{ fontSize: '3rem', fontWeight: 800, color: '#fff', marginBottom: '24px' }}>{blogsCount || 0}</div>
          <Link href="/admin/blogs" style={{ color: 'var(--accent)', textDecoration: 'none', fontWeight: 600, fontSize: '0.95rem' }}>Manage Blogs &rarr;</Link>
        </div>


      </div>



      {/* Custom HTML Embed Editor */}
      <div style={{ marginTop: '32px', background: '#111218', padding: '40px', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.05)' }}>
        <h3 style={{ fontSize: '1.4rem', color: '#fff', fontWeight: 700, marginBottom: '8px' }}>Custom HTML Widget</h3>
        <p style={{ color: 'var(--muted)', fontSize: '0.95rem', marginBottom: '32px' }}>
          Embed third-party iframes or custom HTML (e.g. UptimeRobot or Statuspage widgets). This will render directly on the public status page below the main banner.
        </p>
        <form action={updateStatusHtml} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div>
            <textarea
              name="status_html"
              defaultValue={statusHtml}
              placeholder="<iframe src='...' width='100%' height='400px' frameborder='0'></iframe>"
              rows={6}
              style={{ width: '100%', padding: '14px 16px', borderRadius: '8px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', fontSize: '1rem', outline: 'none', resize: 'vertical' }}
            />
          </div>
          <div>
            <button type="submit" style={{ background: '#f85727', color: '#fff', padding: '14px 40px', borderRadius: '8px', border: 'none', fontWeight: 700, fontSize: '1rem', cursor: 'pointer' }}>
              Save HTML Widget
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
