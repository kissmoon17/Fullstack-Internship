import Navbar from "./components/Navbar";
import TeamMemberCard from "./components/TeamMemberCard";
import Footer from "./components/Footer";
import teamMembers from "./data/teamMembers";

function App() {
    return (
        <div>
            <Navbar />

            <main className="container">
                <h1>Meet Our Team</h1>
                <p>Get to know the people behind our work.</p>

                <div className="team-grid">
                    {teamMembers.map((member) => (
                        <TeamMemberCard
                            key={member.id}
                            name={member.name}
                            role={member.role}
                            department={member.department}
                            email={member.email}
                        />
                    ))}
                </div>
            </main>

            <Footer />
        </div>
    );
}

export default App;