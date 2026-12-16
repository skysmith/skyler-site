import Link from 'next/link'
import SiteFrame, { linkedin } from '../components/SiteFrame'
import styles from '../styles/Home.module.css'

const projects = [
  {
    name: 'Story Dock',
    url: 'https://getstorydock.com/',
    image: '/story-dock.webp',
    alt: 'A Story Dock speaker beside a printed photograph of a desert arch',
  },
  {
    name: 'Clementine Kids',
    url: 'https://clementinekids.com/',
    image: '/clementine-kids.jpg',
    alt: 'A reversible quilt printed with clementines, draped over a crib',
  },
  {
    name: 'Bridger Gear',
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
          Story Dock lets you tap a photo and hear the person in it.
        </p>

        <ul className={styles.work} aria-label="Products and brands">
          {projects.map(({ name, url, image, alt }) => (
            <li key={name}>
              <a href={url}>
                <img src={image} alt={alt} width="400" height="300" />
                <span>{name}</span>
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
