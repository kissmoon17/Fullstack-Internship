const colors = ['sage', 'clay', 'blue', 'rose', 'gold'];
const profilePhotos = {
  1: 'https://images.pexels.com/photos/12824266/pexels-photo-12824266.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop&crop=faces',
  2: 'https://images.pexels.com/photos/17527536/pexels-photo-17527536.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop&crop=faces',
  3: 'https://images.pexels.com/photos/19130705/pexels-photo-19130705.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop&crop=faces',
  4: 'https://images.pexels.com/photos/34782242/pexels-photo-34782242.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop&crop=faces',
  5: 'https://images.pexels.com/photos/18426905/pexels-photo-18426905.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop&crop=faces',
  6: 'https://images.pexels.com/photos/32721706/pexels-photo-32721706.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop&crop=faces',
  7: 'https://images.pexels.com/photos/27357874/pexels-photo-27357874.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop&crop=faces',
  8: 'https://images.pexels.com/photos/34154100/pexels-photo-34154100.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop&crop=faces',
  9: 'https://images.pexels.com/photos/18854138/pexels-photo-18854138.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop&crop=faces',
  10: 'https://images.pexels.com/photos/37330698/pexels-photo-37330698.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop&crop=faces',
};

export default function UserCard({ user, index }) {
  const initials = user.name.split(' ').map((part) => part[0]).slice(0, 2).join('').toUpperCase();
  const photo = profilePhotos[user.id];
  return (
    <article className="user-card">
      <div className={`avatar ${colors[index % colors.length]}${photo ? ' avatar-photo' : ''}`}>
        {photo ? <img src={photo} alt={`Portrait of ${user.name}`} /> : <span aria-hidden="true">{initials}</span>}
      </div>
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
