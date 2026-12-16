import Head from 'next/head'
import styles from '../styles/Home.module.css'

export const linkedin = 'https://www.linkedin.com/in/skywastaken/'
export const invite = 'mailto:team@getstorydock.com?subject=Podcast%20invitation%20for%20Sky%20Smith'
export const demo = 'https://getstorydock.com/#demo'

export default function SiteFrame({ title, description, guest = false, children }) {
  const base = 'https://www.skylersmith.org/'
  const url = guest ? base + 'podcast' : base
  const person = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Sky Smith',
    alternateName: 'Skyler Smith',
    image: base + 'sky-smith.jpg',
    url: base,
    sameAs: [linkedin],
    jobTitle: 'Founder and product developer',
    worksFor: { '@type': 'Organization', name: 'Story Dock', url: 'https://getstorydock.com/' }
  }

  return (
    <div className={styles.site}>
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:url" content={url} />
        <meta property="og:type" content="profile" />
        <meta property="og:image" content={person.image} />
        <meta property="og:image:alt" content="Sky Smith" />
        <link rel="canonical" href={url} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
      </Head>
      {children}
    </div>
  )
}
