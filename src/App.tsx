import { useEffect, useState } from 'react';
import './App.css';

type IconName =
  | 'arrow'
  | 'calendar'
  | 'clock'
  | 'facebook'
  | 'instagram'
  | 'mail'
  | 'menu'
  | 'phone'
  | 'pin'
  | 'play'
  | 'spark'
  | 'x';

const facilities: Array<{
  name: string;
  detail: string;
  image: string;
  category: string;
}> = [
  {
    name: 'Lawn Tennis',
    detail: 'Professional courts · Coaching available',
    image:
      'https://neotiahospitality.com/skyspace/wp-content/uploads/2025/12/2025-11-24-2.webp',
    category: 'Racquet',
  },
  {
    name: 'Padel Court',
    detail: 'Premium glass court · Doubles ready',
    image:
      'https://neotiahospitality.com/skyspace/wp-content/uploads/2025/12/2025-11-24-3.webp',
    category: 'Racquet',
  },
  {
    name: 'Pickle Ball',
    detail: 'Fast-paced games · All skill levels',
    image:
      'https://neotiahospitality.com/skyspace/wp-content/uploads/2025/12/Skyspace-34-scaled.jpg',
    category: 'Racquet',
  },
  {
    name: 'Cricket Practice Net',
    detail: 'Bowling machines · Turf wickets',
    image:
      'https://neotiahospitality.com/skyspace/wp-content/uploads/2025/12/2025-11-24-4.webp',
    category: 'Team',
  },
  {
    name: 'Table Tennis',
    detail: 'Tournament tables · Evening leagues',
    image:
      'https://neotiahospitality.com/skyspace/wp-content/uploads/2025/12/2025-11-24-1.jpg',
    category: 'Indoor',
  },
  {
    name: 'Gymnasium',
    detail: 'Strength floor · Functional training',
    image:
      'https://neotiahospitality.com/skyspace/wp-content/uploads/2025/12/Skyspace-69-1-scaled.jpg',
    category: 'Wellness',
  },
];

const indoorGames = [
  {
    name: 'Carrom',
    image:
      'https://neotiahospitality.com/skyspace/wp-content/uploads/2025/12/2025-11-24-1.webp',
  },
  {
    name: 'Pool Table',
    image:
      'https://neotiahospitality.com/skyspace/wp-content/uploads/2025/12/2025-11-24-2.jpg',
  },
  {
    name: 'Chess',
    image:
      'https://neotiahospitality.com/skyspace/wp-content/uploads/2025/12/2025-11-24.webp',
  },
  {
    name: 'Dart Board',
    image:
      'https://neotiahospitality.com/skyspace/wp-content/uploads/2025/12/2025-11-24-4.webp',
  },
  {
    name: 'Kids Play Zone',
    image:
      'https://neotiahospitality.com/skyspace/wp-content/uploads/2025/12/Skyspace-31-scaled.jpg',
  },
];

const plans = [
  {
    name: 'Individual Membership',
    price: '20,000',
    description:
      'One complete membership for sports, leisure and social experiences.',
    features: [
      'Health club access',
      'Sports & indoor games',
      'Cafe & bar access',
    ],
    featured: true,
  },
];

function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  const paths: Record<IconName, React.ReactNode> = {
    arrow: <path d='m5 12 14 0m-5-5 5 5-5 5' />,
    calendar: (
      <>
        <rect
          x='3'
          y='5'
          width='18'
          height='16'
          rx='2'
        />
        <path d='M16 3v4M8 3v4M3 10h18' />
      </>
    ),
    clock: (
      <>
        <circle
          cx='12'
          cy='12'
          r='9'
        />
        <path d='M12 7v5l3 2' />
      </>
    ),
    facebook: (
      <path d='M14.5 8H17V4h-3.2C10.7 4 9 5.8 9 8.8V11H6v4h3v6h4v-6h3.3l.7-4h-4V9.1c0-.7.3-1.1 1.5-1.1Z' />
    ),
    instagram: (
      <>
        <rect
          x='3'
          y='3'
          width='18'
          height='18'
          rx='5'
        />
        <circle
          cx='12'
          cy='12'
          r='4'
        />
        <circle
          cx='17.5'
          cy='6.5'
          r='.8'
          fill='currentColor'
        />
      </>
    ),
    mail: (
      <>
        <rect
          x='3'
          y='5'
          width='18'
          height='14'
          rx='2'
        />
        <path d='m3 7 9 6 9-6' />
      </>
    ),
    menu: <path d='M4 7h16M4 12h16M4 17h16' />,
    phone: (
      <path d='M6.6 3.5 10 7.9 8.2 10c1.2 2.5 3.3 4.6 5.8 5.8l2.1-1.8 4.4 3.4c-.5 2.1-2.2 3.5-4.3 3.5C9.4 20.9 3.1 14.6 3.1 7.8c0-2.1 1.4-3.8 3.5-4.3Z' />
    ),
    pin: (
      <>
        <path d='M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z' />
        <circle
          cx='12'
          cy='10'
          r='2.5'
        />
      </>
    ),
    play: <path d='m8 5 11 7-11 7Z' />,
    spark: (
      <path d='m12 2 1.7 6.3L20 10l-6.3 1.7L12 18l-1.7-6.3L4 10l6.3-1.7L12 2Z' />
    ),
    x: <path d='M6 6l12 12M18 6 6 18' />,
  };

  return (
    <svg
      width={size}
      height={size}
      viewBox='0 0 24 24'
      fill='none'
      stroke='currentColor'
      strokeWidth='1.7'
      strokeLinecap='round'
      strokeLinejoin='round'
      aria-hidden='true'>
      {paths[name]}
    </svg>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className='site'>
      <header className={`header ${scrolled ? 'header--scrolled' : ''}`}>
        <a
          className='brand'
          href='#home'
          aria-label='Skyspace Sports Club home'>
          <span className='brand-mark'>
            <span>S</span>
          </span>
          <span className='brand-name'>
            SKYSPACE <b>SPORTS CLUB</b>
          </span>
        </a>

        <button
          className='menu-toggle'
          type='button'
          aria-label='Toggle navigation'
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}>
          <Icon
            name={menuOpen ? 'x' : 'menu'}
            size={24}
          />
        </button>

        <nav className={`nav ${menuOpen ? 'nav--open' : ''}`}>
          <a
            href='#experience'
            onClick={closeMenu}>
            The Club
          </a>
          <a
            href='#facilities'
            onClick={closeMenu}>
            Sports
          </a>
          <a
            href='#membership'
            onClick={closeMenu}>
            Membership
          </a>
          <a
            href='#contact'
            onClick={closeMenu}>
            Contact
          </a>
          <a
            className='nav-cta'
            href='#membership'
            onClick={closeMenu}>
            Join the club
            <Icon
              name='arrow'
              size={16}
            />
          </a>
        </nav>
      </header>

      <main>
        <section
          className='hero'
          id='home'>
          <div
            className='hero-media'
            aria-hidden='true'
          />
          <div
            className='hero-shade'
            aria-hidden='true'
          />
          <div className='hero-content'>
            <div className='eyebrow'>
              <Icon
                name='spark'
                size={14}
              />
              Kolkata&apos;s all-in-one destination
            </div>
            <h1>
              Play well.
              <br />
              <em>Live better.</em>
            </h1>
            <p className='hero-copy'>
              Sport, good food and unhurried conversations — all in one
              vibrant destination for families, colleagues and sports lovers.
            </p>
            <div className='hero-actions'>
              <a
                className='button button--light'
                href='#membership'>
                Explore membership
                <Icon
                  name='arrow'
                  size={17}
                />
              </a>
              <a
                className='text-link'
                href='#experience'>
                <span className='play-icon'>
                  <Icon
                    name='play'
                    size={14}
                  />
                </span>
                Discover the club
              </a>
            </div>
          </div>
          <div className='hero-stats'>
            <div>
              <strong>10+</strong>
              <span>Premium facilities</span>
            </div>
            <div>
              <strong>7</strong>
              <span>Days a week</span>
            </div>
            <div>
              <strong>2</strong>
              <span>Signature venues</span>
            </div>
          </div>
          <a
            className='scroll-cue'
            href='#experience'
            aria-label='Scroll to explore'>
            <span />
            Scroll to explore
          </a>
        </section>

        <section
          className='intro section'
          id='experience'>
          <div className='intro-label'>
            <span>01</span>
            <p>The Club Experience</p>
          </div>
          <div className='intro-main'>
            <h2>
              One address.
              <br />
              <em>A thousand ways to unwind.</em>
            </h2>
            <div className='intro-copy'>
              <p>
                Skyspace brings fitness, classic games, family recreation,
                food and drinks together under one roof. Play a match, meet
                old friends or discover something new.
              </p>
              <a
                className='arrow-link'
                href='#facilities'>
                Explore all facilities
                <Icon
                  name='arrow'
                  size={18}
                />
              </a>
            </div>
          </div>
          <div className='experience-grid'>
            <article className='experience-card experience-card--large'>
              <div className='experience-image experience-image--sport' />
              <div className='experience-overlay' />
              <div className='experience-card-content'>
                <span>01 / Sport</span>
                <h3>Move your way.</h3>
                <p>
                  Courts, nets and studios designed for every kind of player.
                </p>
              </div>
            </article>
            <article className='experience-card'>
              <div className='experience-image experience-image--cafe' />
              <div className='experience-overlay' />
              <div className='experience-card-content'>
                <span>02 / Leisure</span>
                <h3>Pause for pleasure.</h3>
                <p>Thoughtful menus and warm spaces for slower moments.</p>
              </div>
            </article>
            <article className='experience-card'>
              <div className='experience-image experience-image--social' />
              <div className='experience-overlay' />
              <div className='experience-card-content'>
                <span>03 / Social</span>
                <h3>Find your people.</h3>
                <p>Events, leagues and easy conversations, every week.</p>
              </div>
            </article>
          </div>
        </section>

        <section
          className='facilities section'
          id='facilities'>
          <div className='section-heading'>
            <div>
              <span className='section-kicker'>The Facilities</span>
              <h2>
                Made for your
                <br />
                <em>kind of play.</em>
              </h2>
            </div>
            <p>
              From a quick game after work to a full Sunday with friends, every
              facility is ready when you are.
            </p>
          </div>

          <div className='facility-grid'>
            {facilities.map((facility, index) => (
              <article
                className='facility-card'
                key={facility.name}>
                <img
                  src={facility.image}
                  alt=''
                  loading='lazy'
                />
                <div className='facility-tint' />
                <div className='facility-number'>0{index + 1}</div>
                <div className='facility-content'>
                  <span>{facility.category}</span>
                  <h3>{facility.name}</h3>
                  <p>{facility.detail}</p>
                </div>
              </article>
            ))}
          </div>

          <div className='indoor-strip'>
            <div>
              <span className='section-kicker'>Also at the club</span>
              <h3>
                Indoor classics,
                <br />
                all in one place.
              </h3>
            </div>
            <div className='indoor-list'>
              {indoorGames.map((game, index) => (
                <div key={game.name}>
                  <span>0{index + 1}</span>
                  <p>{game.name}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className='food section'>
          <div className='food-image'>
            <div className='food-badge'>
              <span>Food &</span>
              <strong>Leisure</strong>
            </div>
          </div>
          <div className='food-content'>
            <span className='section-kicker'>Eat. Sip. Unwind.</span>
            <h2>
              Good days
              <br />
              <em>deserve good taste.</em>
            </h2>
            <p>
              Celebrate every match or simply linger a little longer. Our
              signature venues make the club feel like your favourite place in
              the city.
            </p>
            <div className='venue-list'>
              <article>
                <span>01</span>
                <div>
                  <h3>Loafers Café</h3>
                  <p>All-day comfort food · Fresh brews · Easy afternoons</p>
                </div>
                <Icon
                  name='arrow'
                  size={19}
                />
              </article>
              <article>
                <span>02</span>
                <div>
                  <h3>Sub Zero Bar</h3>
                  <p>Craft pours · Live evenings · Elevated conversations</p>
                </div>
                <Icon
                  name='arrow'
                  size={19}
                />
              </article>
            </div>
          </div>
        </section>

        <section
          className='membership section'
          id='membership'>
          <div className='membership-heading'>
            <div>
              <span className='section-kicker'>Membership</span>
              <h2>
                Find your
                <br />
                <em>place in the club.</em>
              </h2>
            </div>
            <p>
              Simple plans, thoughtful privileges and a community that feels
              like yours from day one.
            </p>
          </div>
          <div className='plans'>
            {plans.map((plan) => (
              <article
                className={`plan ${plan.featured ? 'plan--featured' : ''}`}
                key={plan.name}>
                {plan.featured && <span className='popular'>Most popular</span>}
                <div className='plan-top'>
                  <span>{plan.name}</span>
                  <p>{plan.description}</p>
                </div>
                <div className='price'>
                  <span>₹</span>
                  <strong>{plan.price}</strong>
                  <small>/ year</small>
                </div>
                <ul>
                  {plan.features.map((feature) => (
                    <li key={feature}>
                      <span>✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>
                <a
                  className={`plan-button ${plan.featured ? 'plan-button--light' : ''}`}
                  href={`mailto:unithead.skyspace@neotiahospitality.com?subject=${plan.name}%20Membership`}>
                  Enquire now
                  <Icon
                    name='arrow'
                    size={17}
                  />
                </a>
              </article>
            ))}
          </div>
          <p className='membership-note'>
            All memberships include club access, community events and a
            complimentary orientation session.
          </p>
        </section>

        <section
          className='contact'
          id='contact'>
          <div className='contact-main'>
            <span className='section-kicker section-kicker--light'>
              Visit Skyspace
            </span>
            <h2>
              Your next good
              <br />
              <em>day starts here.</em>
            </h2>
            <p>
              Come for a tour, meet the team and experience the club for
              yourself.
            </p>
            <a
              className='button button--light'
              href='mailto:unithead.skyspace@neotiahospitality.com'>
              Plan your visit
              <Icon
                name='arrow'
                size={17}
              />
            </a>
          </div>
          <div className='contact-details'>
            <div>
              <Icon
                name='clock'
                size={22}
              />
              <span>Club timings</span>
              <p>
                Health Club: 7 AM — 9 PM
                <br />
                Loafers Cafe: 8 AM — 10:30 PM
                <br />
                Sub Zero: 11 AM — 10:30 PM
              </p>
            </div>
            <div>
              <Icon
                name='pin'
                size={22}
              />
              <span>Find us</span>
              <p>
                Ecospace Business Park
                <br />
                Block 3B, 7th Floor, New Town
                <br />
                Kolkata — 700160
              </p>
            </div>
            <div>
              <Icon
                name='phone'
                size={22}
              />
              <span>Talk to us</span>
              <p>
                <a href='tel:+916293768168'>+91 62937 68168</a>
                <br />
                <a href='mailto:unithead.skyspace@neotiahospitality.com'>
                  unithead.skyspace@neotiahospitality.com
                </a>
                <br />
                <a href='mailto:frontoffice.skyspace@neotiahospitality.com'>
                  frontoffice.skyspace@neotiahospitality.com
                </a>
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className='footer-top'>
          <a
            className='brand brand--footer'
            href='#home'>
            <span className='brand-mark'>
              <span>S</span>
            </span>
            <span className='brand-name'>
              SKYSPACE <b>SPORTS CLUB</b>
            </span>
          </a>
          <p>Sports. Leisure. Socializing.</p>
          <div className='social-links'>
            <a
              href='https://www.instagram.com/skyspace_sportsclub_kolkata/'
              target='_blank'
              rel='noreferrer'
              aria-label='Instagram'>
              <Icon
                name='instagram'
                size={19}
              />
            </a>
            <a
              href='https://www.facebook.com/people/Skyspace-Sports-Club/61577682909487/'
              target='_blank'
              rel='noreferrer'
              aria-label='Facebook'>
              <Icon
                name='facebook'
                size={19}
              />
            </a>
          </div>
        </div>
        <div className='footer-bottom'>
          <p>© 2026 Skyspace Sports Club. All rights reserved.</p>
          <p>Made for better days.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
