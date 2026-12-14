import { Link } from 'react-router-dom';
import { Gem, Award, HeartHandshake, Leaf } from 'lucide-react';
import Reveal from '../components/Reveal.jsx';

const VALUES = [
  { icon: Gem, title: 'Exceptional Materials', text: 'GIA-certified, conflict-free diamonds and responsibly sourced 18k gold and platinum.' },
  { icon: Award, title: 'Master Craftsmanship', text: 'Every piece is hand-finished in our Paris atelier by jewelers with decades of experience.' },
  { icon: HeartHandshake, title: 'Lifetime Care', text: 'Complimentary cleaning, resizing and servicing for as long as you own your piece.' },
  { icon: Leaf, title: 'Conscious Luxury', text: 'Recycled metals, traceable stones and plastic-free signature packaging.' },
];

export default function About() {
  return (
    <div className="pt-32">
      <section className="mx-auto max-w-3xl px-6 text-center">
        <Reveal>
          <p className="eyebrow">Our Maison</p>
          <h1 className="mt-3 font-display text-5xl leading-tight md:text-6xl">Crafted with Passion.<br />Designed to Last.</h1>
          <p className="mt-6 leading-relaxed text-smoke">
            AURELLE was founded in 1998 with a single conviction: that fine jewelry should be an heirloom, not an impulse. From our atelier overlooking Place Vendôme, we design pieces that honour the great traditions of the maison — hand sketching, lost-wax casting, stone-setting by eye — while embracing modern responsibility in every material we touch.
          </p>
        </Reveal>
      </section>

      <section className="mx-auto mt-16 max-w-7xl px-6 md:px-8">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {VALUES.map((v, i) => (
            <Reveal key={v.title} delay={i * 80}>
              <div className="h-full border border-ink/10 bg-white p-8 text-center">
                <v.icon size={26} strokeWidth={1.2} className="mx-auto text-gold-dark" />
                <h2 className="mt-4 font-display text-2xl">{v.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-smoke">{v.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto my-24 max-w-3xl px-6 text-center">
        <Reveal>
          <p className="font-display text-3xl italic leading-snug text-ink md:text-4xl">
            “We do not chase seasons. We create the pieces our clients will one day pass to their children.”
          </p>
          <p className="mt-5 text-[11px] uppercase tracking-widest2 text-smoke">Élise Moreau — Founder &amp; Creative Director</p>
          <Link to="/shop" className="btn-gold mt-10">Discover the Collections</Link>
        </Reveal>
      </section>
    </div>
  );
}