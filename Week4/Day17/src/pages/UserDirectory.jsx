import Header from '../components/Header.jsx';
import UserList from '../components/UserList.jsx';
import useFetch from '../hooks/useFetch.js';

const USERS_URL = 'https://jsonplaceholder.typicode.com/users';

export default function UserDirectory() {
  const { data: users, loading, error, refetch } = useFetch(USERS_URL);
  return (
    <div id="top" className="page-shell">
      <Header onRefresh={refetch} loading={loading} />
      <main>
        <section className="intro">
          <p className="eyebrow"><span className="status-dot" /> THE PEOPLE INDEX <span className="issue">VOL. 01 / 2026</span></p>
          <h1>A directory of<br /><em>good people.</em></h1>
          <p className="intro-copy">Meet the people behind the profiles. A simple, live directory built to explore React data fetching.</p>
          <div className="directory-meta"><span>{loading ? 'Fetching profiles' : `${users?.length ?? 0} profiles`}</span><span className="meta-rule" /><span>Updated from the public web</span></div>
        </section>

        <section className="directory-section" aria-live="polite">
          <div className="section-heading"><div><p className="eyebrow">THE DIRECTORY</p><h2>All profiles <span>({users?.length ?? 0})</span></h2></div><p className="sort-note">Listed alphabetically by API order <span>?</span></p></div>
          {loading && <div className="message-panel"><span className="spinner" /><div><h3>Gathering the directory</h3><p>Fetching profile details. This usually takes a moment.</p></div></div>}
          {error && <div className="message-panel error-panel"><div><h3>We couldn�t load the profiles</h3><p>{error} Check your connection and try again.</p><button className="button button-dark" type="button" onClick={refetch}>Try again <span>?</span></button></div></div>}
          {!loading && !error && users && <UserList users={users} />}
        </section>
      </main>
      <footer className="site-footer"><span>People Directory <span className="footer-mark">?</span></span><span>Made for learning React � Week 4 / Day 17</span></footer>
    </div>
  );
}
