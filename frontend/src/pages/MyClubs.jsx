import { useState, useEffect } from "react";
import "../styles/MyClubs.css";
import { Link } from "react-router-dom";
import { api } from "../api"

export default function MyClubs() { 

    //Store real data to display
    const [clubs, setClubs] = useState([]);

    //Load clubs data on component mount
    useEffect(() => {
        async function loadSavedClubs() {
            try {
                const data = await api.getSavedClubs();

                console.log("Saved clubs from backend:", data);


                const formattedClubs = data.map((club) => ({
                    id: club.club_id,
                    name: club.club_name,
                    description: club.club_description,
                    icon: "🏛️", // Placeholder icon, replace with actual icon 
                }));

                setClubs(formattedClubs);
            } catch (error) {
                console.error("Failed to load saved clubs:", error);
            }
        }
        loadSavedClubs();
    }, []);

    //Store the user's current search input
    const [search, setSearch] = useState("");

    //Filter clubs based on names
    const filteredClubs = clubs.filter((club) => 
      club.name.toLowerCase().includes(search.toLowerCase())
    );

    return ( 
        <main className="myclubs">
            {/* Page heading */}
            <header className="myclubs-header">
                <h1>My Clubs</h1>
                <p>Here's a list of your saved clubs:</p>
            </header>

            {/* Main club list container */}
            <section className="myclubs-container">
                {/* search input */}
                <input 
                    className="myclubs-search"
                    type="text"
                    placeholder="Search your clubs..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

                {/* display matching clubs */}
                <div className="myclubs-list">
                    {filteredClubs.length > 0 ? (
                        filteredClubs.map((club) => (
                        <article className="myclubs-item" key={club.id}>
                            <div className="myclubs-icon">{club.icon}</div>

                            <div className="myclubs-info">
                                <div className="myclubs-name-row">
                                    <h2>{club.name}</h2>
                                    <span className="myclubs-role">{club.role}</span>
                                </div>

                                <p>{club.description}</p>
                            </div> 
                            {/* Arrow linking to the club's individual page */}
                            <Link
                            to={`/clubs/${club.id}`}
                            className="myclubs-arrow"
                            aria-label={`View ${club.name}`}
                            >
                            <span aria-hidden="true">›</span>
                            </Link>
                        </article>
                        ))
                    ) : (
                        <p className="myclubs-empty">No matching clubs found</p>
                    )}
                </div>
            </section>
        </main>
    );
}