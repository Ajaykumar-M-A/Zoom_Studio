'use client'
import { ArrowUp,ArrowUpRight } from 'lucide-react'
import type { Settings } from '@/lib/schema'
import type { Photo } from '@/lib/models'
import Contact from './Contact'
import Reviews from './Reviews'
import Picture from './Picture'
import { StoryWrap } from './styles/StoryWrap'

export default function Story({s,bio}:{s:Settings,bio:Photo|null}){
  return <StoryWrap>
    <section className="block split" id="about">
      {bio&&<Picture photo={bio} sizes="(max-width:760px) 100vw, 40vw"/>}
      <div>
        <p className="kicker">About Sachu</p>
        <h2>{s.about.title}</h2>
        <p>{s.about.bio}</p><p>{s.about.highlights}</p>
        <em>{s.hero.signature}</em>
      </div>
    </section>
    <section className="block" id="services">
      <p className="kicker">Services</p><h2>Photography packages</h2>
      <div className="cards">{s.services.map((item,i)=><article key={i}>
        <small>{String(i+1).padStart(2,'0')}</small>
        <h3>{item.name}</h3><p>{item.description}</p>
        <a href="#contact">{item.price} <ArrowUpRight size={17}/></a>
      </article>)}</div>
    </section>
    <Reviews reviews={s.testimonials}/>
    <Contact settings={s}/>
    <footer>
      <span>© {new Date().getFullYear()} Zoom Studio</span>
      {s.social.instagram&&<a href={s.social.instagram} aria-label="Instagram">
        <svg viewBox="0 0 24 24" width="21" fill="none" stroke="currentColor" strokeWidth={2}>
          <rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="5"/>
          <circle cx="18" cy="6" r=".5"/>
        </svg>
      </a>}
      {s.social.facebook&&<a href={s.social.facebook} aria-label="Facebook">
        <svg viewBox="0 0 24 24" width="21" fill="currentColor">
          <path d="M10 23V13H7V9h3V6q0-5 5-5h3v4h-2q-2 0-2 2v2h4l-1 4h-3v10"/>
        </svg>
      </a>}
      <a href="#home">Back to top <ArrowUp size={16}/></a>
    </footer>
  </StoryWrap>
}
