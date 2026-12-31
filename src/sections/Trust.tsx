import { useNavigate } from 'react-router-dom';
import { AnimatedLines, Reveal } from '../components/Reveal';
import { QuoteIcon, ShieldIcon, SparkIcon } from '../components/Icons';

const principles = [
  {
    no: '01',
    title: 'Purify with purpose.',
    body: 'Every stage has a job. Nothing is added for show, and nothing is left in the water that does not belong there.',
  },
  {
    no: '02',
    title: 'Design for the everyday.',
    body: 'A purifier should feel at home on your counter, not hidden away from it. We shape the form around the ritual.',
  },
  {
    no: '03',
    title: 'Earn trust before the first pour.',
    body: 'Before a CRYSTAL reaches a kitchen, it is assembled, checked for leaks and tested for dispensing performance.',
  },
];

const pillars = [
  {
    icon: ShieldIcon,
    title: 'Quality & testing',
    body: 'Each unit passes assembly, leak-integrity and dispense checks before dispatch. Certification details will be published with the final product specification.',
  },
  {
    icon: SparkIcon,
    title: 'Product reliability',
    body: 'Fewer visible seams. A simple touch halo. Components chosen for the long, quiet work of everyday use.',
  },
  {
    icon: QuoteIcon,
    title: 'Support that stays',
    body: 'From choosing your finish to your first filter change, our support team helps you keep your water at its best.',
  },
];

const testimonials = [
  {
    quote:
      'I never thought about what was in my water until I saw it up close. Now the glass on my desk is the first thing I refill every morning.',
    name: 'Ananya R.',
    role: 'Architect · Pune',
    accent: 'a',
  },
  {
    quote:
      'It looks like it belongs in my kitchen, not hidden under the sink. That changed how often I actually use it.',
    name: 'Kabir M.',
    role: 'Product designer · Bengaluru',
    accent: 'b',
  },
  {
    quote:
      'The quiet halo is oddly calming. But it is the taste that keeps me coming back.',
    name: 'Meera S.',
    role: 'Teacher · Kochi',
    accent: 'c',
  },
];

export function Trust() {
  const navigate = useNavigate();
  return (
    <section id="story" className="story" aria-labelledby="story-title">
      <div className="story__glow" aria-hidden="true" />
      <div className="container story__inner">
        <div className="story__hero">
          <span className="eyebrow">08 — Why CRYSTAL</span>
          <AnimatedLines
            as="h2"
            className="story__title"
            lines={['PURE WATER SHOULD', 'NEVER BE A LUXURY.']}
            lineClassName="story__title-line"
            delay={0.05}
          />
          <Reveal className="story__lead" delay={0.25}>
            <p>
              We started CRYSTAL with a simple frustration: the most important thing we drink every day is the
              thing we inspect the least. So we built a purifier that makes clarity visible — and makes it feel
              like second nature.
            </p>
          </Reveal>
        </div>

        <div className="story__columns">
          <Reveal className="story__block story__block--why">
            <span className="story__block-no">Why CRYSTAL exists</span>
            <h3>Clarity should be ordinary.</h3>
            <p>
              Water is the quiet background of every meal, every workout, every late night at the desk. It deserves
              more than a quick glance and a hopeful sip.
            </p>
            <p>
              CRYSTAL exists to close the gap between how water looks and how it is treated. We pair a considered
              multi-stage purification process with a form you will want to leave on the counter.
            </p>
            <button className="text-link" onClick={() => navigate('/technology')}>
              See the technology
            </button>
          </Reveal>

          <div className="story__principles">
            {principles.map((principle, index) => (
              <Reveal key={principle.no} className="story__principle" delay={index * 0.08}>
                <span className="story__principle-no">{principle.no}</span>
                <div>
                  <h3>{principle.title}</h3>
                  <p>{principle.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <div className="story__pillars">
          {pillars.map((pillar, index) => {
            const Icon = pillar.icon;
            return (
              <Reveal key={pillar.title} className="story__pillar" delay={index * 0.08}>
                <div className="story__pillar-icon">
                  <Icon className="h-5 w-5" />
                </div>
                <h3>{pillar.title}</h3>
                <p>{pillar.body}</p>
              </Reveal>
            );
          })}
        </div>

        <div className="story__marquee" aria-hidden="true">
          <div className="story__marquee-track">
            {Array.from({ length: 2 }, (_, copy) => (
              <div className="story__marquee-group" key={copy}>
                <span>Clarity</span>
                <i>✦</i>
                <span>Considered</span>
                <i>✦</i>
                <span>Everyday</span>
                <i>✦</i>
                <span>Refill</span>
                <i>✦</i>
                <span>Repeat</span>
                <i>✦</i>
              </div>
            ))}
          </div>
        </div>

        <div className="story__voices">
          <Reveal className="story__voices-head">
            <span className="eyebrow">In their words</span>
            <h3>
              What people notice
              <br />
              <em>after the first glass.</em>
            </h3>
          </Reveal>

          <div className="story__quotes">
            {testimonials.map((testimonial, index) => (
              <Reveal key={testimonial.name} className={`quote quote--${testimonial.accent}`} delay={index * 0.08}>
                <QuoteIcon className="quote__mark" />
                <blockquote>{testimonial.quote}</blockquote>
                <figcaption>
                  <span className="quote__avatar">{testimonial.name.charAt(0)}</span>
                  <span>
                    <strong>{testimonial.name}</strong>
                    <small>{testimonial.role}</small>
                  </span>
                </figcaption>
              </Reveal>
            ))}
          </div>
          <p className="story__fineprint">Sample feedback for this concept storefront.</p>
        </div>
      </div>
    </section>
  );
}
