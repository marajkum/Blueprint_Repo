import { useEffect, useState } from "react";

interface Track {
  name: string;
  artist: string;
  url: string;
  nowPlaying: boolean;
}

const USER = import.meta.env.VITE_LASTFM_USER;
const KEY = import.meta.env.VITE_LASTFM_KEY;

export default function NowPlaying() {
  const [track, setTrack] = useState<Track | null>(null);

  useEffect(() => {
    if (!USER || !KEY) {
      console.warn("NowPlaying: missing VITE_LASTFM_USER or VITE_LASTFM_KEY");
      return;
    }

    async function load() {
      try {
        const res = await fetch(
          `https://ws.audioscrobbler.com/2.0/?method=user.getrecenttracks&user=${encodeURIComponent(
            USER
          )}&api_key=${KEY}&format=json&limit=1`
        );
        const data = await res.json();
        const tracks = data.recenttracks?.track;
        const t = Array.isArray(tracks) ? tracks[0] : tracks;
        if (!t) return;
        setTrack({
          name: t.name,
          artist: t.artist["#text"],
          url: t.url,
          nowPlaying: t["@attr"]?.nowplaying === "true",
        });
      } catch {
        // keep showing the last known track if a request fails
      }
    }

    load();
    const id = setInterval(load, 10000); // refresh every 10 seconds
    return () => clearInterval(id);
  }, []);

  if (!track) return null;

  return (
    <p className="now-playing">
      {track.nowPlaying ? "Now playing: " : "Last played: "}
      <a href={track.url} target="_blank" rel="noreferrer">
        {track.name}
      </a>{" "}
      by {track.artist}
    </p>
  );
}