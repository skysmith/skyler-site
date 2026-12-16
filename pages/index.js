import Link from 'next/link'
import SiteFrame, { linkedin } from '../components/SiteFrame'
import styles from '../styles/Home.module.css'

const projects = [
  {
    name: 'Story Dock',
    description: 'Tap Grandma’s photo and hear her tell the story behind it.',
    url: 'https://getstorydock.com/',
    image: '/story-dock.webp',
    alt: 'A Story Dock speaker beside a printed photograph of a desert arch',
  },
  {
    name: 'Clementine Kids',
    description: 'We’ve been making cotton baby bedding for 10 years and counting.',
    url: 'https://clementinekids.com/',
    image: '/clementine-kids.jpg',
    alt: 'A reversible quilt printed with clementines, draped over a crib',
  },
  {
    name: 'Bridger Gear',
    description: 'The Hammy Pack is the easiest hammock to carry. It’s the world’s first hammock fanny pack.',
    url: 'https://bridgergear.com/',
    image: '/bridger-gear.jpg',
    alt: 'A camper relaxing in a Bridger Gear hammock in the woods',
  },
]

export default function Home() {
  return (
    <SiteFrame
      title="Sky Smith — Founder and product developer"
      description="Sky Smith (Skyler Smith) is a product developer in northern Utah and the founder of Story Dock. His work includes Clementine Kids and Bridger Gear."
    >
      <main className={styles.home}>
        <img className={styles.portrait} src="/sky-smith.jpg" alt="Sky Smith" width="1280" height="1280" />
        <h1>Sky Smith</h1>
        <p className={styles.intro}>
          I’m a founder and product developer in northern Utah.
        </p>

        <ul className={styles.work} aria-label="Products and brands">
          {projects.map(({ name, description, url, image, alt }, index) => (
            <li key={name}>
              <a href={url} aria-label={name} aria-describedby={`project-${index}`}>
                <img src={image} alt={alt} width="400" height="300" />
                <div>
                  <span>{name}</span>
                  <p id={`project-${index}`}>{description}</p>
                </div>
              </a>
            </li>
          ))}
        </ul>

        <nav className={styles.links} aria-label="Contact and interviews">
          <Link href="/podcast">For podcast hosts</Link>
          <a href={linkedin}>LinkedIn</a>
          <a href="mailto:team@getstorydock.com">Email me</a>
        </nav>
      </main>
    </SiteFrame>
  )
}
