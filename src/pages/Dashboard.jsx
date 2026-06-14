import { useLocation, useNavigate } from 'react-router-dom';
import styles from './Dashboard.module.css';

const stats = [
  { label: 'Courses Enrolled', value: '6', icon: '📚', color: '#6366f1' },
  { label: 'Attendance', value: '87%', icon: '✅', color: '#22c55e' },
  { label: 'Assignments Due', value: '3', icon: '📝', color: '#f59e0b' },
  { label: 'GPA', value: '8.9', icon: '🎓', color: '#22d3ee' },
];

const recent = [
  { subject: 'Data Structures & Algorithms', time: '10:00 AM', room: 'LH-101', status: 'ongoing' },
  { subject: 'Computer Networks', time: '12:00 PM', room: 'LH-203', status: 'upcoming' },
  { subject: 'Operating Systems', time: '02:00 PM', room: 'LH-305', status: 'upcoming' },
  { subject: 'Database Management Systems', time: '04:00 PM', room: 'LH-102', status: 'upcoming' },
];

const notices = [
  { title: 'Mid-semester exam schedule released', date: 'Jun 14', tag: 'Exam' },
  { title: 'Workshop on AI & ML — Registration open', date: 'Jun 13', tag: 'Event' },
  { title: 'Library holiday hours updated', date: 'Jun 12', tag: 'General' },
];

export default function Dashboard() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const email = state?.email || 'student@psgtech.ac.in';
  const name = email.split('@')[0].replace(/\./g, ' ').replace(/\b\w/g, c => c.toUpperCase());

  const handleLogout = () => navigate('/', { replace: true });

  const now = new Date();
  const timeStr = now.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true });
  const dateStr = now.toLocaleDateString('en-IN', { weekday: 'long', month: 'long', day: 'numeric' });

  return (
    <div className={styles.page}>
      {/* Sidebar */}
      <aside className={styles.sidebar}>
        <div className={styles.sidebarBrand}>
          <div className={styles.sidebarLogo}>
            <svg width="22" height="22" viewBox="0 0 32 32" fill="none">
              <circle cx="16" cy="16" r="14" stroke="url(#sg1)" strokeWidth="2.5"/>
              <path d="M10 16.5L14 20.5L22 12.5" stroke="url(#sg2)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
              <defs>
                <linearGradient id="sg1" x1="2" y1="2" x2="30" y2="30" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#6366f1"/><stop offset="1" stopColor="#22d3ee"/>
                </linearGradient>
                <linearGradient id="sg2" x1="10" y1="12" x2="22" y2="21" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#6366f1"/><stop offset="1" stopColor="#22d3ee"/>
                </linearGradient>
              </defs>
            </svg>
          </div>
          <span>PSG<span>Portal</span></span>
        </div>

        <nav className={styles.nav}>
          {[
            { icon: '🏠', label: 'Dashboard', active: true },
            { icon: '📅', label: 'Timetable' },
            { icon: '📊', label: 'Grades' },
            { icon: '📚', label: 'Library' },
            { icon: '📣', label: 'Notices' },
            { icon: '⚙️', label: 'Settings' },
          ].map(item => (
            <button key={item.label} className={`${styles.navItem} ${item.active ? styles.navActive : ''}`}>
              <span className={styles.navIcon}>{item.icon}</span>
              <span>{item.label}</span>
            </button>
          ))}
        </nav>

        <button id="logout-btn" className={styles.logoutBtn} onClick={handleLogout}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/>
          </svg>
          Logout
        </button>
      </aside>

      {/* Main */}
      <main className={styles.main}>
        {/* Top bar */}
        <header className={styles.topbar}>
          <div>
            <p className={styles.greeting}>Good day, <strong>{name}</strong> 👋</p>
            <p className={styles.topbarDate}>{dateStr} &bull; {timeStr}</p>
          </div>
          <div className={styles.avatar}>{name.charAt(0)}</div>
        </header>

        {/* Stats */}
        <section className={styles.stats}>
          {stats.map(s => (
            <div key={s.label} className={styles.statCard} style={{ '--accent': s.color }}>
              <div className={styles.statIcon}>{s.icon}</div>
              <div>
                <p className={styles.statValue}>{s.value}</p>
                <p className={styles.statLabel}>{s.label}</p>
              </div>
            </div>
          ))}
        </section>

        {/* Bottom grid */}
        <div className={styles.grid}>
          {/* Today's Schedule */}
          <section className={styles.card}>
            <h2 className={styles.cardTitle}>Today's Schedule</h2>
            <ul className={styles.schedule}>
              {recent.map((r, i) => (
                <li key={i} className={`${styles.scheduleItem} ${r.status === 'ongoing' ? styles.ongoing : ''}`}>
                  <div className={styles.scheduleDot} style={{ background: r.status === 'ongoing' ? '#22c55e' : '#6366f1' }} />
                  <div className={styles.scheduleInfo}>
                    <p className={styles.scheduleSubject}>{r.subject}</p>
                    <p className={styles.scheduleMeta}>{r.time} &bull; {r.room}</p>
                  </div>
                  {r.status === 'ongoing' && <span className={styles.badge}>Live</span>}
                </li>
              ))}
            </ul>
          </section>

          {/* Notices */}
          <section className={styles.card}>
            <h2 className={styles.cardTitle}>Notices</h2>
            <ul className={styles.notices}>
              {notices.map((n, i) => (
                <li key={i} className={styles.noticeItem}>
                  <div className={styles.noticeMeta}>
                    <span className={styles.noticeTag}>{n.tag}</span>
                    <span className={styles.noticeDate}>{n.date}</span>
                  </div>
                  <p className={styles.noticeTitle}>{n.title}</p>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </main>
    </div>
  );
}
