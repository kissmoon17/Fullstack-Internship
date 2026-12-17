function TeamMemberCard({ name, role, email, department }) {
    return (
        <div className="team-card">
            <div className="avatar">
                {name.charAt(0)}
            </div>

            <h2>{name}</h2>
            <p className="role">{role}</p>
            <p>{department}</p>
            <p>{email}</p>
        </div>
    );
}

export default TeamMemberCard;