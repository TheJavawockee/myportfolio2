import { useEffect, useRef, useState } from 'react'
import Nav from './components/Nav'
import Footer from './components/Footer'

const games = [
  { name: 'Escape the Room', path: 'EscapeTheRoom/index.html', description: 'Find the clues and make your way out.' },
  { name: 'Turret Defense', path: 'Turretdefenset/index.html', description: 'Hold the line against incoming waves.' },
  { name: 'Fruit Slicer', path: 'FruitSlicer/index.html', description: 'A quick arcade slicing challenge.' },
  { name: 'Free the Key', path: 'FreeTheKey/index.html', description: 'Solve the puzzle and free the key.' },
  { name: 'Catch Up Time', path: 'Catchuptime/index.html', description: 'Race the clock in this little game.' },
  { name: 'Tile Match', path: 'TileMatchGame/index.html', description: 'Test your eye for matching patterns.' },
  { name: 'Flapping Bird', path: 'Flapping%20bird%20template/index.html', description: 'Guide your bird through the obstacles.' },
  { name: 'Game Test Build', path: 'New%20project/index.html', description: 'Take a look at an early game build.' },
]

const gallery = [
  ['Landscape-1.png', 'Mountain landscape'], ['Landscape-2.png', 'A second landscape'],
  ['Ford-Mustang.jpeg', 'Ford Mustang'], ['Lambo.jpeg', 'Lamborghini'],
  ['Mclaren.jpeg', 'McLaren'], ['Planet.jpeg', 'A colourful planet'],
  ['Tree.jpeg', 'A tree study'], ['Souls.jpeg', 'Fantasy artwork'],
]

function Modal({ onClose, audioRef }) {
  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    const wasPlaying = audioRef.current && !audioRef.current.paused
    if (wasPlaying) audioRef.current.pause()
    document.body.style.overflow = 'hidden'
    const handleKey = (event) => { if (event.key === 'Escape') onClose() }
    window.addEventListener('keydown', handleKey)
    return () => {
      window.removeEventListener('keydown', handleKey)
      document.body.style.overflow = previousOverflow
      if (wasPlaying) audioRef.current?.play().catch(() => {})
    }
  }, [audioRef, onClose])

  return <div className="modal" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose() }}>
    <section className="modal-content" role="dialog" aria-modal="true" aria-labelledby="welcome-title">
      <button className="close" type="button" onClick={onClose} aria-label="Close welcome dialog">×</button>
      <img src="/Images/Logo.png" alt="The Javawockee logo" className="modal-figure" />
      <p className="eyebrow">WELCOME TO MY CORNER OF THE INTERNET</p>
      <h2 id="welcome-title">The Force Is Strong With This One</h2>
      <p>Thanks for stopping by. May the Force be with you.</p>
    </section>
  </div>
}

export default function App() {
  const [feedbackOpen, setFeedbackOpen] = useState(false)
  const [modalOpen, setModalOpen] = useState(false)
  const [musicPlaying, setMusicPlaying] = useState(false)
  const [volume, setVolume] = useState(0.7)
  const audioRef = useRef(null)

  useEffect(() => {
    const audio = new Audio('/main.mp3')
    audio.loop = true
    audio.volume = volume
    audioRef.current = audio
    const sync = () => setMusicPlaying(!audio.paused)
    audio.addEventListener('play', sync)
    audio.addEventListener('pause', sync)
    return () => {
      audio.pause()
      audio.removeEventListener('play', sync)
      audio.removeEventListener('pause', sync)
      audioRef.current = null
    }
  }, [])

  useEffect(() => { if (audioRef.current) audioRef.current.volume = volume }, [volume])

  async function toggleMusic() {
    if (!audioRef.current) return
    if (audioRef.current.paused) await audioRef.current.play().catch(() => {})
    else audioRef.current.pause()
  }

  return <div className="app-root">
    <Nav />
    <main id="home">
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-mark" /> GAMING · CREATIVITY · TECHNOLOGY</p>
          <h1>Welcome to<br /><span>The Javawockee.</span></h1>
          <p className="lead">A place for games, creative projects, photography, and everything I’m learning along the way.</p>
          <div className="hero-actions">
            <button className="btn btn-primary" type="button" onClick={() => setModalOpen(true)}>Try the demo <span aria-hidden="true">↗</span></button>
            <a href="#gallery" className="btn btn-outline">Explore the gallery <span aria-hidden="true">↓</span></a>
          </div>
          <p className="hero-note">INDEPENDENT PROJECTS · MADE WITH CURIOSITY</p>
        </div>
        <div className="hero-art" aria-label="The Javawockee creative studio">
          <div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" />
          <div className="art-core"><img src="/Images/Logo.png" alt="" /></div>
          <span className="art-tag tag-top">PLAYER 01 <i /></span><span className="art-tag tag-bottom">CREATIVE MODE: ON</span>
        </div>
      </section>

      <section className="section" id="projects">
        <div className="section-heading"><div><p className="eyebrow">A LITTLE BIT OF EVERYTHING</p><h2>Made for the curious.</h2></div><p className="section-intro">Small games, creative experiments, and works in progress. Jump in and have a look around.</p></div>
        <div className="feature-grid">
          <a className="feature-card feature-games" href="#games"><span className="card-index">01 / PLAY</span><span className="feature-symbol" aria-hidden="true">✳</span><h3>Games</h3><p>Pick a game, take a break, and see how far you get.</p><span className="card-link">BROWSE GAMES <span>↗</span></span></a>
          <a className="feature-card feature-gallery" href="#gallery"><span className="card-index">02 / LOOK</span><span className="feature-symbol" aria-hidden="true">◉</span><h3>Gallery</h3><p>Photography, artwork, and things that caught my eye.</p><span className="card-link">OPEN GALLERY <span>↗</span></span></a>
          <a className="feature-card feature-about" href="#about"><span className="card-index">03 / ABOUT</span><span className="feature-symbol" aria-hidden="true">⌁</span><h3>The journey</h3><p>Learning, building, and sharing the process along the way.</p><span className="card-link">GET TO KNOW ME <span>↗</span></span></a>
        </div>
      </section>

      <section className="section games-section" id="games">
        <div className="section-heading"><div><p className="eyebrow">PRESS START</p><h2>Choose your game.</h2></div><span className="count-badge">{String(games.length).padStart(2, '0')} GAMES</span></div>
        <div className="game-grid">{games.map((game, index) => <a className="game-card" href={`/${game.path}`} target="_blank" rel="noreferrer" key={game.name}><span className="game-number">{String(index + 1).padStart(2, '0')}</span><span className="game-info"><strong>{game.name}</strong><span>{game.description}</span></span><span className="game-arrow" aria-label="Opens in a new tab">↗</span></a>)}</div>
      </section>

      <section className="section gallery-section" id="gallery">
        <div className="section-heading"><div><p className="eyebrow">THROUGH MY LENS</p><h2>Selected snapshots.</h2></div><a className="plain-link" href="/gallery.html">More in the original gallery <span>↗</span></a></div>
        <div className="gallery-grid">{gallery.map(([file, alt], index) => <figure className={`gallery-item gallery-item-${index + 1}`} key={file}><img src={`/Images/${file}`} alt={alt} loading="lazy" /><figcaption>{alt}</figcaption></figure>)}</div>
      </section>

      <section className="section about-section" id="about">
        <div className="about-avatar"><img src="/Images/joe.jpeg" alt="Joe, founder and creator of The Javawockee" loading="lazy" /></div>
        <div className="about-copy"><p className="eyebrow">THE PERSON BEHIND THE PROJECTS</p><h2>Hi, I’m Joe.</h2><p>I’m a content creator, Twitch streamer, and aspiring web developer. Javawockee is where my love of technology, storytelling, games, and creative expression all comes together.</p><p>I’m learning by making things and sharing the journey as I go.</p><div className="social-links"><a href="https://www.youtube.com/@JavaWok?sub_confirmation=1" target="_blank" rel="noreferrer">YouTube ↗</a><a href="https://www.twitch.tv/javawockee" target="_blank" rel="noreferrer">Twitch ↗</a><a href="/about.html">More about me ↗</a></div></div>
      </section>

      <section className="section music-section" aria-labelledby="music-title"><div><p className="eyebrow">SET THE MOOD</p><h2 id="music-title">A little background music?</h2><p>Music starts only when you press play.</p></div><div className="music-controls"><button type="button" className="btn btn-primary" onClick={toggleMusic}>{musicPlaying ? 'Pause music' : 'Play music'} <span aria-hidden="true">{musicPlaying ? 'Ⅱ' : '♪'}</span></button><label className="volume-control" htmlFor="music-volume">VOLUME<input id="music-volume" type="range" min="0" max="1" step="0.01" value={volume} onChange={(event) => setVolume(Number(event.target.value))} /></label></div></section>

      <section className={`section feedback-section${feedbackOpen ? ' feedback-open' : ''}`} id="feedback"><div><p className="eyebrow">YOUR TURN</p><h2>Help me make it better.</h2><p>Have a thought or an idea? I’d love to hear it.</p></div><button type="button" className="btn btn-outline" aria-expanded={feedbackOpen} aria-controls="feedback-form" onClick={() => setFeedbackOpen(!feedbackOpen)}>{feedbackOpen ? 'Close feedback' : 'Give feedback'} <span aria-hidden="true">{feedbackOpen ? '−' : '+'}</span></button>{feedbackOpen && <div className="feedback-form" id="feedback-form"><p>The feedback form has not been connected yet. You can reach me on <a href="https://www.twitch.tv/javawockee" target="_blank" rel="noreferrer">Twitch</a>.</p></div>}</section>
    </main>
    <Footer />
    {modalOpen && <Modal onClose={() => setModalOpen(false)} audioRef={audioRef} />}
  </div>
}
