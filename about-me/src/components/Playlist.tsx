import NowPlaying from "./NowPlaying";

export default function Playlist() {
  return (
    <section>
      <h2>On Repeat</h2>
      <NowPlaying />
      <iframe
        className="playlist"
        title="Manas's Apple Music playlist"
        allow="autoplay *; encrypted-media *;"
        height="450"
        loading="lazy"
        sandbox="allow-forms allow-popups allow-same-origin allow-scripts allow-storage-access-by-user-activation allow-top-navigation-by-user-activation"
        src="https://embed.music.apple.com/us/playlist/manas/pl.u-Z6JXms9eXzW"
      />
    </section>
  );
}