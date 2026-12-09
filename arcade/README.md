# Neon Arcade

The arcade is available at `/arcade/` when deployed from the repository root. The entry screen starts after the visitor selects Insert Coin.

## Music

Add `*.mp3` files to `arcade/music/`, then add their title, artist, and relative file path to `arcade/tracks.json`. Example:

```json
[
  { "title": "First Sunday", "artist": "The Javawockee", "file": "music/first-sunday.mp3" }
]
```

The audio playlist fetches `tracks.json`, so use a web server or GitHub Pages rather than opening `index.html` as a local file.

## Embedded content

Suno, Spotify, Twitch, and YouTube links are set in `app.js`. Set `youtubeVideoId` to an 11-character public video ID to enable the featured video embed. Twitch embeds use the current hostname for the player parent.
