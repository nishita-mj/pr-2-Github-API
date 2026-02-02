import html2canvas from 'html2canvas';
import React, { useEffect, useState } from 'react'

const App = () => {
    const [query, setQuery] = useState("octocat");
    const [user, setUser] = useState({});

    const getUserData = () => {
        let userName = document.getElementById("username").value;

        setQuery(userName)
    }

    useEffect(() => {
        const fetchUserData = async () => {
            const API_URL = `https://api.github.com/users/${query}`;
            const res = await fetch(API_URL);
            const data = await res.json();

            setUser(data);
        }

        if (query) {
            fetchUserData();
        }

    }, [query])

    const visitProfile = () => {
        if (user.html_url) {
            window.open(user.html_url, "_blank");
        } else {
            alert("Search a user first");
        }
    };

    const downloadCard = () => {
        const card = document.getElementById("user-card");

        if (!card) {
            alert("No card to download");
            return;
        }

        html2canvas(card, {
            useCORS: true,
            allowTaint: false,
            backgroundColor: "#ffffff"
        }).then((canvas) => {
            const link = document.createElement("a");
            link.download = `${query}-github-card.png`;
            link.href = canvas.toDataURL("image/png");
            link.click();
        });
    };


    return (
        <div>
            <div>
                <div className="form-box">
                    <label>GitHub Username</label>
                    <input type="text" placeholder="Enter username" id='username' />
                    <button className="search-btn" onClick={getUserData}>Get User Card</button>
                </div>
                <div className="card" id="user-card">
                    <img src={user.avatar_url || "https://github.com/identicons/default.png"} alt="User Avatar" crossOrigin="anonymous" />
                    <h2>{user.name}</h2>
                    <p>{user.bio}</p>
                    <div className="info">
                        <div>
                            <span>Followers</span>
                            <strong>{user.followers}</strong>
                        </div>
                        <div>
                            <span>Following</span>
                            <strong>{user.following}</strong>
                        </div>
                        <div>
                            <span>Repos</span>
                            <strong>{user.public_repos}</strong>
                        </div>
                    </div>
                </div>
                <div className="action-buttons">
                    <button className="profile-btn" onClick={visitProfile} >Visit Profile</button>
                    <button className="download-btn" onClick={downloadCard}>Download Card</button>
                </div>
            </div>


        </div>
    )
}

export default App