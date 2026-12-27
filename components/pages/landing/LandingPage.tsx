import {
  Be_Vietnam_Pro,
  Bricolage_Grotesque,
  Nunito,
  Playfair_Display,
  Plus_Jakarta_Sans,
} from 'next/font/google'
import Image from 'next/image'

import { CacheQuestion } from './CacheQuestion'
import apple from './images/apple.webp'
import bigguard from './images/bigguard.webp'
import bigguardPhone from './images/bigguard-phone.webp'
import castle from './images/castle.webp'
import fairyTale from './images/fairy-tale.webp'
import kidhub from './images/kidhub.webp'
import robot from './images/robot.webp'
import rover from './images/rover.webp'
import systemDesign from './images/system-design.webp'
import styles from './landing.module.css'
import { jobs, profile } from './profile'

const body = Be_Vietnam_Pro({
  variable: '--font-body',
  subsets: ['latin'],
  weight: ['400', '500', '600'],
})
const display = Bricolage_Grotesque({
  variable: '--font-display',
  subsets: ['latin'],
  axes: ['opsz'],
})
const kid = Nunito({
  variable: '--font-kid',
  subsets: ['latin'],
  weight: '900',
})
const tale = Playfair_Display({
  variable: '--font-tale',
  subsets: ['latin'],
  weight: '700',
})
const guard = Plus_Jakarta_Sans({
  variable: '--font-guard',
  subsets: ['latin'],
  weight: '700',
})

const kidFacts = [
  {
    icon: castle,
    title: 'An adult checks first',
    text: 'Every shared game waits for approval, and children never type a name.',
  },
  {
    icon: apple,
    title: '13 learning games',
    text: 'Sudoku, spelling, telling the time, math and a typing race.',
  },
  {
    icon: rover,
    title: 'Four languages',
    text: 'Vietnamese, English, German and French, in the browser or on Android.',
  },
]

export function LandingPage() {
  return (
    <div
      id="top"
      className={`${styles.page} ${body.variable} ${display.variable} ${kid.variable} ${tale.variable} ${guard.variable}`}
    >
      <header className={`${styles.wrap} ${styles.header}`}>
        <a href="#top" className={styles.brand}>
          maxxx.dev
        </a>
        <nav aria-label="Main">
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a href={profile.github}>GitHub</a>
        </nav>
      </header>

      <main>
        <section className={`${styles.wrap} ${styles.hero}`}>
          <h1>
            I&apos;m Maxx. I build big websites, and small worlds of my own.
          </h1>
          <p>
            Software engineer at <a href={profile.magnolia}>Magnolia CMS</a>{' '}
            since 2020. Lately I have also been making a study tool, a game
            maker and picture books for children, and a security app.
          </p>
        </section>

        <nav id="work" aria-label="Recent work" className={styles.tiles}>
          <a href="#systemdesign" className={styles.systemDesign}>
            <NodesArt />
            <span>
              <strong>System Design</strong>
              Learn by answering questions
            </span>
          </a>
          <a href="#kidhub" className={styles.kidhub}>
            <Image src={robot} alt="" priority />
            <span>
              <strong>KidHub</strong>A 3D game maker for kids
            </span>
          </a>
          <a href="#fairytale" className={styles.fairyTale}>
            <CottageArt />
            <span>
              <strong>Fairy Tales</strong>
              Picture books in six languages
            </span>
          </a>
          <a href="#bigguard" className={styles.bigguard}>
            <ShieldArt />
            <span>
              <strong>BigGuard</strong>
              Blocks malicious websites
            </span>
          </a>
        </nav>

        <section id="systemdesign" className={styles.systemDesign}>
          <div className={`${styles.wrap} ${styles.columns}`}>
            <div className={styles.copy}>
              <h2>System Design Roadmap</h2>
              <p>
                A roadmap you learn by answering, not only by reading. 3,156
                questions on 488 topics, from choosing an answer to filling in
                flowcharts and tracing sequence diagrams.
              </p>
              <p>
                It brings back what you got wrong until you know it. No account,
                and progress stays in your browser.
              </p>
              <a href={profile.systemDesign} className={styles.button}>
                Open the roadmap
              </a>
            </div>
            <CacheQuestion />
          </div>
          <div className={`${styles.wrap} ${styles.roadmapShot}`}>
            <Image
              src={systemDesign}
              alt="The roadmap page: a searchable list of 25 sections, a card for each section, and a button that starts a 12-question sprint"
            />
          </div>
        </section>

        <section id="kidhub" className={styles.kidhub}>
          <div className={styles.wrap}>
            <div className={styles.kidIntro}>
              <h2>KidHub, home of Bip&apos;s Game Workshop</h2>
              <div className={styles.copy}>
                <p>
                  Children shape a 3D world, then teach its characters what to
                  do with picture tiles: when this happens, do that. Then they
                  press Play and find out if they were right.
                </p>
                <a href={profile.kidhub} className={styles.button}>
                  Open KidHub
                </a>
              </div>
            </div>
            <Image
              src={kidhub}
              className={styles.kidShot}
              alt="The game editor: a red robot and a yellow rover on a green block island with apples, trees and a pool, above a row of building tools"
            />
            <div className={styles.kidFacts}>
              {kidFacts.map(({ icon, title, text }) => (
                <div key={title}>
                  <Image src={icon} alt="" />
                  <div>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="fairytale" className={styles.fairyTale}>
          <div className={`${styles.wrap} ${styles.columns}`}>
            <div className={styles.copy}>
              <h2>The Fairy Tale Cottage</h2>
              <p>
                Sixteen classic tales for children who are learning a language,
                told one sentence per page. They tap a word to hear it, and can
                show the same sentence in a second language.
              </p>
              <p>
                English, French, Italian, Spanish, German and Vietnamese. Each
                tale has questions and word games, and finishing tales opens new
                ones.
              </p>
              <p>
                The story library runs on Magnolia CMS, the platform I work on
                every day.
              </p>
              <a href={profile.fairyTale} className={styles.button}>
                Open the cottage
              </a>
            </div>
            <Image
              src={fairyTale}
              className={styles.taleShot}
              alt="A page of The Three Little Pigs: a pig, straw and a house on green hills, with the sentence in English and in Spanish below"
            />
          </div>
        </section>

        <section id="bigguard" className={styles.bigguard}>
          <div className={`${styles.wrap} ${styles.columns}`}>
            <div className={styles.copy}>
              <h2>BigGuard</h2>
              <p>
                A security app that blocks known malicious sites and addresses
                for every app on a device, not only the browser. It also shows
                which tracking companies your apps talk to.
              </p>
              <p className={styles.quiet}>
                What it records stays on the device, and recording is off until
                you switch it on. When a check did not run, it says &quot;Not
                checked&quot; instead of showing a green light.
              </p>
              <p className={styles.quiet}>
                Written in Rust, with one interface for desktop and phone. Free,
                under the GPL.
              </p>
              <p className={styles.warning}>
                In early development. Please don&apos;t rely on it for
                protection yet.
              </p>
            </div>
            <div className={styles.guardShots}>
              <Image
                src={bigguard}
                alt="BigGuard on a desktop, with sample data: a red attack notice above a card that says protection is on"
              />
              <Image src={bigguardPhone} alt="The same dashboard on a phone" />
            </div>
          </div>
        </section>

        <section id="about" className={`${styles.wrap} ${styles.columns}`}>
          <div className={styles.copy}>
            {profile.photo && (
              <Image
                src={profile.photo}
                alt="Maxx"
                width={200}
                height={200}
                className={styles.photo}
              />
            )}
            <h2>About me</h2>
            <p>
              I&apos;m Minh Nguyen, Maxx online. I have been a software engineer
              since 2015, mostly in Java, mostly on systems that many people
              depend on.
            </p>
            <p>
              My work is often about why a page is slow, what happens when a
              server dies, and who can see what they shouldn&apos;t. My own
              projects are where I build things from scratch.
            </p>
          </div>
          <ol className={styles.jobs}>
            {jobs.map(({ year, company, url, text }) => (
              <li key={year}>
                <span>{year}</span>
                <div>
                  <h3>{url ? <a href={url}>{company}</a> : company}</h3>
                  <p>{text}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>
      </main>

      <footer className={styles.footer}>
        <div className={styles.wrap}>
          <p>Building something? Write to me.</p>
          <div>
            {profile.email && (
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
            )}
            <a href={profile.github}>GitHub</a>
          </div>
        </div>
      </footer>
    </div>
  )
}

function NodesArt() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 300 220"
      fill="none"
      stroke="#fff"
      strokeWidth="5"
    >
      <path d="M52 110 150 44M52 110l98 66M150 44h100M150 176h100M150 44v132M150 44l100 132" />
      <circle cx="52" cy="110" r="27" fill="#fff" />
      <g fill="#3657d6">
        <circle cx="150" cy="44" r="20" />
        <circle cx="150" cy="176" r="20" />
        <circle cx="250" cy="176" r="20" />
      </g>
      <circle cx="250" cy="44" r="20" fill="#ffc107" stroke="#ffc107" />
    </svg>
  )
}

function CottageArt() {
  return (
    <svg aria-hidden="true" viewBox="0 0 300 220">
      <circle cx="206" cy="36" r="24" fill="#ffd23f" />
      <ellipse cx="150" cy="186" rx="146" ry="28" fill="#6fbf73" />
      <path d="M54 146h12v40H54zM240 142h12v44h-12z" fill="#8b5a2b" />
      <path d="m60 58 36 92H24zM246 74l32 76h-64z" fill="#a7dca0" />
      <path d="M112 112h84v76h-84z" fill="#ffe3cf" />
      <path d="m154 58 62 56H92z" fill="#d9534f" />
      <path d="M142 188v-28a12 12 0 0 1 24 0v28z" fill="#8b5a2b" />
      <path d="M172 126h14v14h-14z" fill="#ffd23f" />
    </svg>
  )
}

function ShieldArt() {
  return (
    <svg aria-hidden="true" viewBox="240 200 544 640">
      <path
        d="M512 216 764 312v196c0 152-104 262-252 316-148-54-252-164-252-316V312z"
        fill="#494bd6"
      />
      <path
        d="m396 520 84 84 156-172"
        fill="none"
        stroke="#f2efff"
        strokeWidth="60"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
