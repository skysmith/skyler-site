import { useState } from 'react'
import Link from 'next/link'
import SiteFrame, { invite, demo } from '../components/SiteFrame'
import styles from '../styles/Home.module.css'

const bio = 'Sky Smith is a product developer and the founder of Story Dock. He built a sound box for his kid, then wondered what would happen if you put a photo of Grandma on top and heard her voice. Today he’ll show us how to start a conversation with one old photo.'

const topics = [
  ['“I don’t remember.”', 'What do you ask next? We’ll try a smaller question about a car, a kitchen or the person holding the camera.'],
  ['Two hours of family interviews.', 'How do you find the twenty seconds everyone wants to hear again? We’ll talk about keeping the original and pairing one moment with a photo.'],
  ['From a toy to Story Dock.', 'How a sound box I built for my kid turned into a way to hear the voices behind family photos.'],
]

function HostTools() {
  const [status, setStatus] = useState('')

  async function copy() {
    try {
      await navigator.clipboard.writeText(bio)
      setStatus('Introduction copied.')
    } catch {
      const selection = window.getSelection()
      const range = document.createRange()
      range.selectNodeContents(document.getElementById('bio'))
      selection.removeAllRanges()
      selection.addRange(range)
      setStatus('Text selected. Use ⌘C or Ctrl+C to copy.')
    }
  }

  return (
    <>
      <div className={styles.links}>
        <button type="button" onClick={copy}>Copy intro</button>
        <a href="/sky-smith.jpg" download="Sky-Smith.jpg">Download headshot</a>
        <button type="button" onClick={() => window.print()}>Print guest sheet</button>
      </div>
      <div className={styles.status} role="status">{status}</div>
    </>
  )
}

export default function Podcast() {
  return (
    <SiteFrame
      guest
      title="Sky Smith — Podcast guest"
      description="Invite Sky Smith, founder of Story Dock, for a conversation about family photos, voices and the things we build for our kids."
    >
      <main className={styles.guest}>
        <Link href="/" className={styles.byline}>
          <img className={styles.portrait} src="/sky-smith.jpg" alt="" width="1280" height="1280" />
          Sky Smith
        </Link>
        <h1>What happened right after this photo?</h1>
        <p>
          Bring an old family photo to the interview. Describe it for anyone listening.
          I’ll ask who was behind the camera, and we’ll follow the first detail that makes you smile.
        </p>
        <p>
          Listeners can try it with a parent or grandparent that night. All they need is a picture
          and a phone. Ask before recording, then play it back together.
        </p>
        <div className={styles.links}>
          <a href={invite}>Invite me on your podcast</a>
          <a href={demo}>Watch Story Dock in action</a>
        </div>

        <section>
          <h2>Episode ideas</h2>
          <ul>
            {topics.map(([title, detail]) => (
              <li key={title}><strong>{title}</strong> {detail}</li>
            ))}
          </ul>
        </section>

        <section>
          <h2>A short intro</h2>
          <p id="bio">{bio}</p>
          <HostTools />
        </section>
        <footer>
          <a href={invite}>team@getstorydock.com</a>
          <span className={styles.printOnly}>getstorydock.com/#demo</span>
        </footer>
      </main>
    </SiteFrame>
  )
}
