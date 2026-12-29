const colors = ['sage', 'clay', 'blue', 'rose', 'gold'];

export default function UserCard({ user, index }) {
  const initials = user.name.split(' ').map((part) => part[0]).slice(0, 2).join('').toUpperCase();
  return (
    <article className="user-card">
      <div className={`avatar ${colors[index % colors.length]}`} aria-hidden="true">{initials}</div>
      <div className="user-info">
        <p className="user-number">PERSON {String(index + 1).padStart(2, '0')}</p>
        <h2>{user.name}</h2>
        <p className="username">@{user.username}</p>
        <a className="user-email" href={`mailto:${user.email}`}>{user.email}</a>
        <div className="user-details">
          <p><span aria-hidden="true">?</span> {user.address.city}</p>
          <p><span aria-hidden="true">?</span> {user.company.name}</p>
        </div>
      </div>
      <a className="website-link" href={`https://${user.website}`} target="_blank" rel="noreferrer" aria-label={`Visit ${user.name}'s website`}>?</a>
    </article>
  );
}
