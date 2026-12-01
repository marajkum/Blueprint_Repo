import { useState, useEffect } from "react";

function GitHubStats() {
    const [repos, setRepos] = useState(0);
    const [followers, setFollowers] = useState(0);
    const [stars, setStars] = useState(0);

    useEffect(() => {
        fetch("https://api.github.com/users/Austin-ctrl")
            .then(res => res.json())
            .then(data => {
                setRepos(data.public_repos);
                setFollowers(data.followers);
            });

        fetch("https://api.github.com/users/Austin-ctrl/repos?per_page=100")
            .then(res => res.json())
            .then(data => {
                let total = 0;

                for (const repo of data) {
                    total += repo.stargazers_count;
                }

                setStars(total);
            });
    }, []);

    return (
        <section className="max-w-6xl mx-auto px-8 py-16 border-t border-slate-800">
            <h2 className="text-3xl font-bold mb-8">
                GitHub Stats
            </h2>

            <div className="grid grid-cols-3 gap-6 text-center">

                <div>
                    <p className="text-3xl font-bold text-white">
                        {repos}
                    </p>
                    <p>Repositories</p>
                </div>

                <div>
                    <p className="text-3xl font-bold text-white">
                        {followers}
                    </p>
                    <p>Followers</p>
                </div>

                <div>
                    <p className="text-3xl font-bold text-white">
                        {stars}
                    </p>
                    <p>Stars</p>
                </div>

            </div>
        </section>
    );
}

export default GitHubStats;