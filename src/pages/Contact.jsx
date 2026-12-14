import { useState } from 'react';
import { Phone, Mail, MapPin, Instagram, Facebook, Twitter } from 'lucide-react';
import Reveal from '../components/Reveal.jsx';

const empty = { name: '', email: '', subject: '', message: '' };

export default function Contact() {
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState({});
  const [sentName, setSentName] = useState('');

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    const errs = {};
    if (!form.name.trim()) errs.name = 'Please enter your name.';
    if (!/^\S+@\S+\.\S+$/.test(form.email)) errs.email = 'Please enter a valid email.';
    if (form.message.trim().length < 10) errs.message = 'Please write at least 10 characters.';
    setErrors(errs);
    if (Object.keys(errs).length) return;
    // Capture the name BEFORE resetting the form.
    const name = form.name;
    setSentName(name);
    setForm({ ...empty });
  };

  return (
    <main className="max-w-6xl mx-auto px-6 py-20">
      <Reveal>
        <p className="eyebrow">Client Care</p>
        <h1 className="font-serif text-4xl md:text-5xl mt-3 mb-4">We Are at Your Service</h1>
        <p className="text-neutral-600 max-w-xl mb-12">
          Our client advisors are available to guide you through every purchase,
          from selecting the perfect piece to after-care and engraving.
        </p>
      </Reveal>

      <div className="grid md:grid-cols-5 gap-12">
        <Reveal className="md:col-span-3">
          {sentName ? (
            <div className="border border-[--color-gold]/40 bg-[--color-ivory] p-10 text-center">
              <p className="font-serif text-3xl mb-2">Merci, {sentName || 'friend'}.</p>
              <p className="text-neutral-600">
                Your message has been received. A client advisor will reply within one business day.
              </p>
              <button className="btn-outline mt-6" onClick={() => setSentName('')}>
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={submit} noValidate className="space-y-5">
              <div>
                <label htmlFor="c-name" className="text-xs uppercase tracking-widest">Name</label>
                <input id="c-name" className="field mt-1" value={form.name} onChange={set('name')} />
                {errors.name && <p className="text-red-600 text-sm mt-1">{errors.name}</p>}
              </div>
              <div>
                <label htmlFor="c-email" className="text-xs uppercase tracking-widest">Email</label>
                <input id="c-email" type="email" className="field mt-1" value={form.email} onChange={set('email')} />
                {errors.email && <p className="text-red-600 text-sm mt-1">{errors.email}</p>}
              </div>
              <div>
                <label htmlFor="c-subject" className="text-xs uppercase tracking-widest">Subject</label>
                <input id="c-subject" className="field mt-1" value={form.subject} onChange={set('subject')} />
              </div>
              <div>
                <label htmlFor="c-msg" className="text-xs uppercase tracking-widest">Message</label>
                <textarea id="c-msg" rows="5" className="field mt-1" value={form.message} onChange={set('message')} />
                {errors.message && <p className="text-red-600 text-sm mt-1">{errors.message}</p>}
              </div>
              <button type="submit" className="btn-gold w-full sm:w-auto">Send Message</button>
            </form>
          )}
        </Reveal>

        <Reveal className="md:col-span-2 space-y-8">
          <div>
            <h2 className="font-serif text-2xl mb-3">Maison AURELLE</h2>
            <p className="text-neutral-600 flex items-start gap-3">
              <MapPin size={18} className="mt-1 shrink-0 text-[--color-gold]" />
              12 Place Vendôme, 75001 Paris, France
            </p>
          </div>
          <div className="space-y-3 text-neutral-700">
            <p className="flex items-center gap-3">
              <Phone size={18} className="text-[--color-gold]" /> +33 1 42 61 00 00
            </p>
            <p className="flex items-center gap-3">
              <Mail size={18} className="text-[--color-gold]" /> care@aurelle.com
            </p>
          </div>
          <div>
            <h3 className="text-xs uppercase tracking-widest mb-3">Follow the Maison</h3>
            <div className="flex gap-4">
              <a href="#instagram" aria-label="Instagram" className="p-2 border border-neutral-200 hover:border-[--color-gold] transition-colors"><Instagram size={18} /></a>
              <a href="#facebook" aria-label="Facebook" className="p-2 border border-neutral-200 hover:border-[--color-gold] transition-colors"><Facebook size={18} /></a>
              <a href="#twitter" aria-label="Twitter" className="p-2 border border-neutral-200 hover:border-[--color-gold] transition-colors"><Twitter size={18} /></a>
            </div>
          </div>
          <div className="border-t border-neutral-200 pt-6 text-sm text-neutral-600">
            <p>Boutique hours</p>
            <p className="mt-1">Monday – Saturday · 10:00 – 19:00</p>
            <p>Sunday · Closed</p>
          </div>
        </Reveal>
      </div>
    </main>
  );
}