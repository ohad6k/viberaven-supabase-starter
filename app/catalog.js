'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import {
  ArrowDown, ArrowDownRight, ArrowRight, ArrowUpRight, CalendarDays, Check, Clock3,
  MapPin, Moon, Sun, X,
} from 'lucide-react';
import { eventDate, eventDateParts, eventTime, repo } from '../lib/events';

const artwork = {
  ceramics: '/workshops/ceramics.webp',
  print: '/workshops/print.webp',
  film: '/workshops/film.webp',
  wood: '/workshops/wood.webp',
};
const setupUrl = '/setup';

function Wordmark() {
  return <><span className="brand-mark" aria-hidden="true"><i /><i /><i /><i /></span><span>Fieldwork<span className="brand-period">.</span></span></>;
}

function Artwork({ event, featured }) {
  const src = Object.hasOwn(artwork, event.image_key) ? artwork[event.image_key] : null;
  const date = eventDateParts(event.starts_at);

  return (
    <div className={featured ? 'event-art featured-art' : 'event-art'}>
      {src && <Image src={src} alt="" fill preload={featured} sizes={featured
        ? '(max-width: 760px) 100vw, (max-width: 1320px) 55vw, 710px'
        : '(max-width: 620px) 100vw, (max-width: 900px) 50vw, 420px'} />}
      {featured ? (
        <div className="date-stamp" aria-hidden="true"><span>{date.month}</span><strong>{date.day}</strong></div>
      ) : (
        <div className="art-meta">
          <span className="art-label">{event.category}</span>
          <Availability seats={event.seats_remaining} />
        </div>
      )}
    </div>
  );
}

function Availability({ seats }) {
  const state = seats === 0 ? 'sold' : seats <= 2 ? 'low' : 'open';
  return (
    <span className={`availability ${state}`}>
      <span aria-hidden="true" />
      {seats === 0 ? 'Sold out' : `${seats} ${seats === 1 ? 'seat' : 'seats'} left`}
    </span>
  );
}

function EventButton({ event, booked, onSelect, featured }) {
  const sold = event.seats_remaining === 0 && !booked && !event.hasPendingBooking;
  const label = booked ? 'View booking' : event.hasPendingBooking ? 'Check booking' : sold ? 'Sold out' : 'Book a seat';
  return (
    <button
      type="button"
      className={`button ${featured ? 'button-primary' : 'button-outline'}`}
      onClick={() => onSelect(event.id)}
      aria-label={booked ? `View booking for ${event.title}` : `${label}: ${event.title}`}
      disabled={sold}
    >
      {label}
      {!sold && (booked ? <Check size={15} /> : <ArrowRight size={16} />)}
    </button>
  );
}

function EventCard({ event, booked, onSelect, featured = false }) {
  const Title = featured ? 'h2' : 'h3';
  return (
    <article className={featured ? 'featured event-card' : 'event-card'}>
      <Artwork event={event} featured={featured} />
      <div className="event-copy">
        {featured ? <p className="eyebrow feature-label"><span /> Featured workshop</p> : null}
        {!featured && <time className="card-date" dateTime={event.starts_at}>{eventDate(event.starts_at)} · {eventTime(event.starts_at)}</time>}
        <Title className="event-title">{event.title}</Title>
        <p className="event-description">{event.description}</p>
        <div className="event-details">
          {featured && <time dateTime={event.starts_at}><CalendarDays size={17} /> {eventDate(event.starts_at)} · {eventTime(event.starts_at)}</time>}
          <span><MapPin size={featured ? 17 : 15} /> {event.venue}</span>
        </div>
        <div className="event-actions">
          {featured && <Availability seats={event.seats_remaining} />}
          <EventButton event={event} booked={booked} onSelect={onSelect} featured={featured} />
        </div>
      </div>
    </article>
  );
}

function BookingDialog({ dialog, event, booked, demo, onBook, onClose }) {
  const [pending, setPending] = useState(false);
  const submitting = useRef(false);
  const [status, setStatus] = useState(null);

  useEffect(() => {
    dialog.current.showModal();
  }, [dialog]);

  async function submit(eventSubmit) {
    eventSubmit.preventDefault();
    if (submitting.current) return;
    submitting.current = true;
    setPending(true);
    try {
      setStatus(await onBook(event, new FormData(eventSubmit.currentTarget).get('email')));
    } finally {
      submitting.current = false;
      setPending(false);
    }
  }

  const messages = {
    sold_out: 'The last seat was booked while you were here.',
    missing: 'This workshop is no longer available.',
    closed: 'Bookings for this workshop have closed.',
    invalid: 'Check your email address and try again.',
    unavailable: 'We couldn’t confirm your booking. Please try again.',
  };
  const closed = ['sold_out', 'missing', 'closed'].includes(status)
    || (event.seats_remaining === 0 && !event.hasPendingBooking);

  return (
    <dialog
      ref={dialog} className="booking-dialog" aria-labelledby="booking-title"
      onClose={onClose}
      onCancel={(e) => { if (submitting.current) e.preventDefault(); }}
    >
      <div className="dialog-header flex items-center justify-between">
        <p className="eyebrow">{booked ? 'Booking confirmed' : 'Workshop booking'}</p>
        <button type="button" className="icon-button" aria-label="Close booking" onClick={() => dialog.current.close()} disabled={pending}><X size={20} /></button>
      </div>
      <div className="dialog-body">
        {booked && <span className="booking-check"><Check size={26} /></span>}
        <h2 id="booking-title" aria-live="polite">{booked ? 'Your seat is saved.' : event.title}</h2>
        {booked && <p className="dialog-event-title">{event.title}</p>}
        <div className="event-details dialog-details">
          <time dateTime={event.starts_at}><CalendarDays size={17} /> {eventDate(event.starts_at)} · {eventTime(event.starts_at)}</time>
          <span><Clock3 size={17} /> {event.duration_minutes} min</span>
          <span><MapPin size={17} /> {event.venue}</span>
        </div>
        {booked ? (
          <div className="dialog-end">
            {demo && <p>This demo booking is saved on this device.</p>}
            <button type="button" className="button button-primary w-full" onClick={() => dialog.current.close()}>Back to workshops <ArrowRight size={17} /></button>
          </div>
        ) : (
          <form className="dialog-end" onSubmit={submit}>
            {demo ? <p>Reserve one demo seat on this device.</p> : (
              <label htmlFor="booking-email">Email address
                <input id="booking-email" name="email" type="email" autoComplete="email" maxLength={254} required disabled={pending || closed} />
              </label>
            )}
            {messages[status] && <p className="booking-error" role="alert">{messages[status]}</p>}
            <button type="submit" className="button button-primary w-full" disabled={pending || closed}>
              {closed ? 'Booking closed' : pending ? 'Booking…' : 'Confirm booking'} <ArrowRight size={17} />
            </button>
          </form>
        )}
      </div>
    </dialog>
  );
}

function readStorage(key) {
  try {
    const value = JSON.parse(localStorage.getItem(key));
    if (value && typeof value === 'object' && !Array.isArray(value)) return value;
  } catch {}
  return {};
}

function saveStorage(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch {}
}

export function Catalog({ events, mode }) {
  const [availableOnly, setAvailableOnly] = useState(false);
  const [selected, setSelected] = useState(null);
  const [bookings, setBookings] = useState({});
  const [remaining, setRemaining] = useState({});
  const dialog = useRef(null);
  const demo = mode === 'demo';
  const storageKey = demo ? 'fieldwork.demo-bookings' : 'fieldwork.bookings';
  const eventKey = (event) => `${event.id}/${event.starts_at}`;

  useEffect(() => {
    const sync = () => setBookings(readStorage(storageKey));
    sync();
    function onStorage(event) {
      if (event.key === storageKey || event.key === null) sync();
    }
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, [storageKey]);

  function toggleTheme() {
    const root = document.documentElement;
    const theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    root.dataset.theme = theme;
    try { localStorage.setItem('fieldwork.theme', theme); } catch {}
  }

  async function book(event, email) {
    const key = eventKey(event);
    function saveBooking(booking) {
      const next = { ...bookings, ...readStorage(storageKey) };
      if (booking) next[key] = booking;
      else delete next[key];
      saveStorage(storageKey, next);
      setBookings(next);
    }

    if (demo) {
      saveBooking({ booked: true });
      return 'booked';
    }

    try {
      const requestId = readStorage(storageKey)[key]?.requestId ?? bookings[key]?.requestId ?? crypto.randomUUID();
      saveBooking({ requestId });
      const response = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ eventId: event.id, requestId, email }),
      });
      const result = await response.json();
      if (Number.isInteger(result.seats_remaining)) {
        setRemaining((current) => ({ ...current, [key]: result.seats_remaining }));
      }
      if (response.ok && result.status === 'booked') saveBooking({ requestId, booked: true });
      else if (['sold_out', 'missing', 'closed', 'invalid'].includes(result.status)) saveBooking(null);
      return result.status ?? 'unavailable';
    } catch {
      return 'unavailable';
    }
  }

  const current = events.map((event) => {
    const key = eventKey(event);
    return {
      ...event,
      booked: Boolean(bookings[key]?.booked),
      hasPendingBooking: Boolean(bookings[key]?.requestId && !bookings[key]?.booked),
      seats_remaining: demo
        ? Math.max(0, event.seats_remaining - (bookings[key]?.booked ? 1 : 0))
        : remaining[key] ?? event.seats_remaining,
    };
  });
  const featured = current.find((event) => event.featured);
  const list = current.filter((event) => event !== featured);
  const visible = availableOnly ? list.filter((event) => event.seats_remaining > 0) : list;
  const selectedEvent = current.find((event) => event.id === selected);

  return (
    <>
      <a className="skip-link" href="#workshops">Skip to workshops</a>
      <header className="masthead">
        <nav className="shell masthead-inner" aria-label="Main navigation">
          <a className="brand" href="/" aria-label="Fieldwork home"><Wordmark /></a>
          <a className="nav-schedule" href="#workshops">Workshops <ArrowDown size={13} /></a>
          <div className="masthead-tools">
            {mode !== 'connected' && <a className="setup-link" href={setupUrl}>
              <span className="setup-desktop">Connect Supabase</span><span className="setup-mobile">Setup</span><ArrowUpRight size={14} />
            </a>}
            <button type="button" className="icon-button theme-toggle" aria-label="Switch color theme" onClick={toggleTheme}>
              <Moon className="theme-moon" size={18} /><Sun className="theme-sun" size={18} />
            </button>
          </div>
        </nav>
      </header>
      <main className="shell">
        <header className="intro">
          <div>
            <p className="eyebrow intro-label">The workshop calendar</p>
            <h1>Make time <span>to make.</span></h1>
          </div>
          <p className="intro-copy">Small-group workshops in Brooklyn. Pick something you’ve been meaning to try.<ArrowDownRight aria-hidden="true" size={22} /></p>
        </header>
        {featured && <EventCard event={featured} booked={featured.booked} onSelect={setSelected} featured />}
        <section id="workshops" className="workshops" aria-labelledby="workshops-title" tabIndex={-1}>
          <div className="section-header">
            <h2 id="workshops-title">{featured ? 'More workshops' : 'Upcoming workshops'}</h2>
            {list.length > 0 && <div className="filter-group" role="group" aria-label="Filter workshops">
              <button type="button" aria-pressed={!availableOnly} onClick={() => setAvailableOnly(false)}>All workshops</button>
              <button type="button" aria-pressed={availableOnly} onClick={() => setAvailableOnly(true)}>Seats available</button>
            </div>}
          </div>
          {visible.length > 0 ? (
            <div className="event-grid">
              {visible.map((event) => <EventCard key={event.id} event={event} booked={event.booked} onSelect={setSelected} />)}
            </div>
          ) : (
            <div className="empty-state">
              <p>{mode === 'incomplete' ? 'Finish connecting Supabase to load the workshop calendar.'
                : mode === 'unavailable' ? 'The workshop calendar is temporarily unavailable.'
                : availableOnly ? 'There are no open seats in these workshops.' : 'There are no upcoming workshops.'}</p>
              {availableOnly && <button type="button" className="button button-outline" onClick={() => setAvailableOnly(false)}>Show all workshops</button>}
              {(mode === 'incomplete' || mode === 'unavailable') && <a className="button button-outline" href={setupUrl}>Connect Supabase <ArrowUpRight size={15} /></a>}
            </div>
          )}
        </section>
      </main>
      <footer className="shell footer">
        <a className="brand" href="/" aria-label="Fieldwork home"><Wordmark /></a>
        {demo && <span className="demo-note">Demo mode · Bookings stay on this device</span>}
        <a className="source-link" href={repo}>View source <ArrowUpRight size={14} /></a>
      </footer>
      {selectedEvent && <BookingDialog key={selectedEvent.id} dialog={dialog} event={selectedEvent}
        booked={selectedEvent.booked} demo={demo} onBook={book} onClose={() => setSelected(null)} />}
    </>
  );
}
