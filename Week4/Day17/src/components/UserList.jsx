import UserCard from './UserCard.jsx';

export default function UserList({ users }) {
  return <div className="user-grid">{users.map((user, index) => <UserCard key={user.id} user={user} index={index} />)}</div>;
}
