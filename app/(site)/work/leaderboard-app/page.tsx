import Link from 'next/link';
import Image from 'next/image';
import MobileCarousel from '@/components/MobileCarousel';

export const metadata = { title: 'Comp Leaderboard — Erik Lachapelle' };

const CAROUSEL_SLIDES = [
  { src: '/images/leaderboard-images/lead-main.png',         alt: 'Leaderboard main view' },
  { src: '/images/leaderboard-images/lead-login.png',        alt: 'Sign in screen' },
  { src: '/images/leaderboard-images/lead-submit.png',       alt: 'Submit score screen' },
  { src: '/images/leaderboard-images/lead-menu-rxpanded.png', alt: 'Navigation menu expanded' },
  { src: '/images/leaderboard-images/lead-profile.png',      alt: 'Athlete profile screen' },
];

export default function LeaderboardApp() {
  return (
    <>
      {/* INTRO */}
      <section className="cs-intro">
        <div className="rev">
          <h1 className="cs-title">Comp<br />Leader<br />board</h1>
          <p className="cs-subtitle">A leaderboard for fitness competitions.</p>
          <p className="cs-description">A live competition leaderboard for my gym community. Members create an account, submit their scores and watch the rankings update in real time. From idea to launch in one month.</p>
        </div>
        <div className="cs-meta-grid rev d2">
          <div className="cs-meta-card"><div className="cs-meta-label">Role</div><div className="cs-meta-value">Product designer &amp; developer</div></div>
          <div className="cs-meta-card"><div className="cs-meta-label">Tools</div><div className="cs-meta-value">Figma, Bolt.new, Supabase, ChatGPT</div></div>
          <div className="cs-meta-card"><div className="cs-meta-label">Timeline</div><div className="cs-meta-value">1 month</div></div>
          <div className="cs-meta-card"><div className="cs-meta-label">Outcome</div><div className="cs-meta-value">A mobile-friendly leaderboard that can support hundreds of scores.</div></div>
        </div>
      </section>

      {/* BANNER 1 */}
      <div className="cs-banner rev">
        <Image src="/images/leaderboard-images/leader-banner.png" alt="Athletes in the gym" fill style={{ objectFit: 'cover', opacity: 0.85, mixBlendMode: 'multiply' }} />
      </div>

      {/* SECTION 1 */}
      <section className="cs-section">
        <div className="cs-section-heading rev">
          <div className="cs-section-num">01 —</div>
          <h2 className="cs-section-title">The<br />Problem</h2>
          <p className="cs-section-sub">We needed a way to keep score for our in-house competition.</p>
        </div>
        <div className="cs-col rev d1">
          <div>
            <div className="cs-col-label">The Context</div>
            <div className="cs-col-body">
              <p>I coach at a gym called Academy Of Lions. Every year many of us compete in the CrossFit Open — a worldwide fitness competition that requires a paid entry fee.</p>
              <p>Many of our members don&rsquo;t want to pay the fee to sign up — but still want to have fun and compete against each other.</p>
            </div>
          </div>
        </div>
        <div className="cs-col rev d2">
          <div>
            <div className="cs-col-label">The Solution</div>
            <div className="cs-col-body"><p>We needed an internal &ldquo;Shadow Leaderboard&rdquo; — a free, low-stakes platform where every member could log scores, see their friends&rsquo; results, and feel part of the event, regardless of their budget or skill level.</p></div>
          </div>
        </div>
      </section>

      {/* APP SCREENSHOTS */}
      <div className="cs-app-screens rev">
        <Image src="/images/leaderboard-images/lead-main.png" alt="Leaderboard main view" width={300} height={600} style={{ flex: 1, height: 600, objectFit: 'contain' }} />
        <Image src="/images/leaderboard-images/lead-login.png" alt="Sign in" width={300} height={600} style={{ flex: 1, height: 600, objectFit: 'contain' }} />
        <Image src="/images/leaderboard-images/lead-submit.png" alt="Submit score" width={300} height={600} style={{ flex: 1, height: 600, objectFit: 'contain' }} />
        <Image src="/images/leaderboard-images/lead-menu-rxpanded.png" alt="Navigation menu" width={300} height={600} style={{ flex: 1, height: 600, objectFit: 'contain' }} />
      </div>

      {/* SECTION 2 */}
      <section className="cs-section">
        <div className="cs-section-heading rev">
          <div className="cs-section-num">02 —</div>
          <h2 className="cs-section-title">The<br />Approach</h2>
          <p className="cs-section-sub">Get a first version live quickly, then improve it based on how people use it.</p>
        </div>
        <div className="cs-col rev d1">
          <div>
            <div className="cs-col-label">Building the First Version</div>
            <div className="cs-col-body">
              <p>I already knew the people who would be using the leaderboard and had a good understanding of what they needed. With a tight timeline, I decided to get a first version up and running using <strong>Bolt.new</strong>, then make improvements based on how people actually used it.</p>
              <p>I took the lead on figuring out what the leaderboard needed to do, how it should look and how people would interact with it.</p>
              <p>Using AI tools helped me get the first version up and running quickly, but there was still plenty of work to do. I tested the leaderboard with gym members, made changes based on their feedback and worked through issues with how scores were submitted and displayed.</p>
            </div>
          </div>
        </div>
        <div className="cs-col rev d2">
          <div>
            <div className="cs-col-label">Going Full Stack With Supabase</div>
            <div className="cs-col-body"><p>A leaderboard is useless without data. I used <strong>Supabase</strong> to store athletes, workouts and scores. I hadn&rsquo;t worked with SQL before, so I used ChatGPT to help me plan the database structure:</p></div>
            <ul className="cs-list">
              <li>Users (Athletes) linked to Workouts</li>
              <li>Row-Level Security — ensuring users can only edit their own scores</li>
              <li>Real-time updates for the live leaderboard view</li>
            </ul>
          </div>
        </div>
      </section>

      {/* BANNER 3 — testing video */}
      <div className="cs-banner rev" style={{ background: '#0d0b09' }}>
        <video
          src="/images/leaderboard-images/leaderboard-testing.mp4"
          autoPlay muted loop playsInline
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </div>

      {/* SECTION 3 */}
      <section className="cs-section">
        <div className="cs-section-heading rev">
          <div className="cs-section-num">03 —</div>
          <h2 className="cs-section-title">Testing</h2>
          <p className="cs-section-sub">I gathered 10 athletes and observed them inputting scores in real-time.</p>
        </div>
        <div className="cs-span-2 rev d2">
          <div className="cs-gap-list">
            <div className="cs-gap-item">
              <div className="cs-gap-tag">The Heuristic Fail</div>
              <div className="cs-gap-problem">Users didn&rsquo;t know how to get back to the main page. I assumed the logo was a good enough &ldquo;Home&rdquo; button.</div>
              <div className="cs-gap-fix"><strong>The Fix:</strong> I implemented a standard hamburger menu with explicit navigation labels.</div>
            </div>
            <div className="cs-gap-item">
              <div className="cs-gap-tag">The Content Design Fail</div>
              <div className="cs-gap-problem">When a user tried to overwrite a score, the app threw a generic error: &ldquo;Failed to submit.&rdquo;</div>
              <div className="cs-gap-fix"><strong>The Fix:</strong> I rewrote the error handling logic to provide specific guidance: &ldquo;You already have a score. Please delete your previous entry to submit a new one.&rdquo;</div>
              <div className="cs-gap-img">
                <Image src="/images/leaderboard-images/error-msging -compare.png" alt="Error messaging before and after" width={800} height={400} style={{ width: '100%', height: 'auto', display: 'block' }} />
              </div>
            </div>
            <div className="cs-gap-item">
              <div className="cs-gap-tag">The Responsive Fail</div>
              <div className="cs-gap-problem">On smaller iPhone screens, the keyboard overlapped the &ldquo;Save&rdquo; button in the profile editor.</div>
              <div className="cs-gap-fix"><strong>The Fix:</strong> I manually adjusted the CSS breakpoints and padding — a detail the AI overlooked.</div>
            </div>
            <div className="cs-gap-item">
              <div className="cs-gap-tag">The Builder Privilege Fail</div>
              <div className="cs-gap-problem">During testing, I found an issue that was giving my own scores an unfair advantage.</div>
              <div className="cs-gap-fix"><strong>The Fix:</strong> I fixed the calculations to make sure everyone&rsquo;s scores were being treated equally. Turns out people care quite a bit about a fair leaderboard.</div>
            </div>
          </div>
        </div>
      </section>

          
    {/* MOBILE CAROUSEL */}
    <MobileCarousel slides={CAROUSEL_SLIDES} />

      {/* SECTION 4 */}
      <section className="cs-section">
        <div className="cs-section-heading rev">
          <div className="cs-section-num">04 —</div>
          <h2 className="cs-section-title">Conclusion</h2>
          <p className="cs-section-sub">The app successfully hosted our competition data, allowing members to engage without the financial barrier.</p>
        </div>
        <div className="cs-col rev d1">
          <div>
            <div className="cs-col-label">The Takeaway</div>
            <div className="cs-col-body">
              <p>This project challenged my view of the &ldquo;Design Process.&rdquo; In the past, this would have been a much longer undertaking. With AI tools and a &ldquo;Maker&rdquo; mindset, it took a fraction of the time.</p>
              <p>It proved that <strong>Product Thinking &gt; Pixel Pushing</strong>. The value wasn&rsquo;t in the UI (which is standard); the value was in identifying the user need, managing the data structure, and shipping a working solution.</p>
            </div>
          </div>
        </div>
        <div className="cs-col rev d2">
          <div>
            <div className="cs-col-label">Next Steps</div>
            <div className="cs-col-body"><p>The CrossFit Open is coming up again. We are making a bigger push this year to get people to participate through the leaderboard.</p></div>
          </div>
        </div>
      </section>

      

      {/* NEXT */}
      <div className="cs-next rev">
        <Link href="/work/the-wod-timer" className="cs-next-btn">Next Project →</Link>
      </div>
    </>
  );
}
