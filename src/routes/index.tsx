import { createFileRoute } from '@tanstack/react-router';
import { useEffect, useState } from 'react';
import { ArrowRight, ArrowUpRight, ArrowDown, Play, Pause, Instagram, Facebook, Globe, Sparkles, Flower2, Heart, Headphones, Circle } from 'lucide-react';
import { Dialog, DialogContent, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import sky from '@/assets/mimosa-sky.asset.json';
import funding from '@/assets/creative-funding.asset.json';
import impact from '@/assets/shared-impact.asset.json';
import community from '@/assets/community-meadow.asset.json';

export const Route = createFileRoute('/')({
  head: () => ({ meta: [
    { title: 'Prospera — Create. Finance. Develop. Together.' },
    { name: 'description', content: 'A place for bold ideas and collective impact. Discover how Prospera brings local projects, creators, and communities together.' },
    { property: 'og:title', content: 'Prospera — Better ideas, together.' },
    { property: 'og:description', content: 'Create, finance, and develop ideas that make a difference.' },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary_large_image' },
  ] }),
  component: Home,
});

const features = [
  { id: 'funding', number: '01', title: 'Transparent Funding', tag: 'local projects & initiatives', image: funding.url, description: 'Good ideas deserve a clear path forward.', body: 'Bring your community into the story. Share your idea, explain what it needs, and show supporters how their contributions will make a difference. Clear goals and open updates keep everyone connected from the first step to the final result.', points: ['Clear goals and project budgets', 'A direct connection with supporters', 'Progress shared every step of the way'] },
  { id: 'impact', number: '02', title: 'Inspiration & Impact', tag: 'catalyst for new ideas', image: impact.url, description: 'Small beginnings. Meaningful change.', body: 'Discover the people imagining a better future. From creative projects to neighborhood initiatives, inspiration grows when ideas are shared. Find your spark, connect with a purpose, and help the next great idea take shape.', points: ['Ideas rooted in real communities', 'Creative and environmental initiatives', 'Local action with a wider impact'] },
  { id: 'community', number: '03', title: 'Participation & Involvement', tag: 'democratic decision', image: community.url, description: 'The future is a group project.', body: 'There is more than one way to make a difference. Share your perspective, lend your skills, or champion an idea you believe in. Prospera is built around participation, so the people who care about a project can be part of its journey.', points: ['A voice for every participant', 'Collaboration beyond contributions', 'Shared decisions and shared possibilities'] },
];

function Mark() {
  return <svg viewBox="0 0 46 28" fill="none" aria-hidden="true"><path d="M2 4 12 23 23 4 34 23 44 4M2 24 12 5 23 24 34 5 44 24" stroke="currentColor" strokeWidth="2.6" strokeLinejoin="round" /></svg>;
}

function Home() {
  const [active, setActive] = useState<string | null>(null);
  const [playing, setPlaying] = useState(false);
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  const feature = features.find(item => item.id === active);
  function scrollToProjects() {
    setActive(null);
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  return (
    <main className="site-shell">
      <section className="opening" aria-label="Welcome to Prospera">
        <img className="sky-photo" src={sky.url} alt="A creator holding yellow mimosa flowers beneath a blue sky" fetchPriority="high" />
        <div className="photo-side">
          <nav className="photo-nav" aria-label="Community links">
            <div className="account-buttons"><button onClick={() => setActive('login')}>Log In</button><button onClick={() => setActive('signup')}>Sign Up</button></div>
            <div className="social-buttons"><button aria-label="Instagram community" onClick={() => setActive('social')}><Instagram /></button><button aria-label="Facebook community" onClick={() => setActive('social')}><Facebook /></button><button aria-label="Global community" onClick={() => setActive('social')}><Globe /></button></div>
          </nav>
          <div className="conversation">
            <div className="message first-message"><p>Hi all! 👋 I want to share with you my new<br className="desktop-break" /> concept and ask you to finance it 🙏</p><span className="message-time">9:37</span><span className="reactions">❤️ 🙌 💡</span></div>
            <div className={`voice-message ${playing ? 'is-playing' : ''}`}><button aria-label={playing ? 'Close concept story' : 'Read concept story'} onClick={() => setPlaying(!playing)}>{playing ? <Pause fill="currentColor" /> : <Play fill="currentColor" />}</button><div className="waveform" aria-hidden="true">{Array.from({length: 39}, (_, i) => <i key={i} style={{height: `${5 + ((i * 17 + 9) % 29)}px`, animationDelay: `${i * .045}s`}} />)}</div><span className="voice-duration">{playing ? 'Reading' : 'Read'}</span><img src={sky.url} alt="" /></div>
            {playing && <div className="story-transcript" role="status">“Let’s turn a little idea into a big, positive change. Together.”</div>}
            <div className="message thanks-message"><p>Thanks for support! 🙌</p><span className="message-time">9:42</span></div>
            <div className="shared-photo"><img src={funding.url} alt="A creative community member in a lime-green sweater" /><span className="reactions">❤️ 🙌 🔥</span></div>
          </div>
        </div>
        <div className="intro-panel">
          <header className="brand-nav"><div className="brand"><Mark /><span>PROSPERA</span></div><button className="menu-button" onClick={() => setActive('menu')}><span className="menu-symbol"><i/><i/><i/></span><span>Menu</span></button></header>
          <div className="intro-content"><h1><span className="headline-row"><span>Create.</span><span>Finance.</span><button aria-label="Discover Prospera" onClick={scrollToProjects}><ArrowRight /></button></span><span className="headline-row"><span>Develop.</span><span>Together.</span></span></h1>
            <div className="intro-description"><p><Circle size={15} fill="currentColor" /> Crowdfunding platform for influencers and entrepreneurs <ArrowRight size={18}/></p><p><ArrowDown size={17}/> Support / Funding initiatives</p><p>&amp; Global Impact <ArrowUpRight size={18}/></p></div>
            <div className="intro-actions"><button className="pill-button join-button" onClick={() => setActive('join')}>Join Us Now <span className="accent-dot"/></button><button className="text-button" onClick={() => setActive('about')}>Read more <ArrowRight size={20}/></button></div>
          </div>
          <div className="collaboration"><div className="collaboration-icons"><span><Flower2 /></span><span><Sparkles /></span><span><Flower2 /></span></div><p>Collaboration can change the world //</p></div>
        </div>
        <button className="scroll-button" aria-label="Scroll to projects" onClick={scrollToProjects}><Headphones size={18}/></button>
      </section>
      <section className="projects-section" id="projects">
        <div className="section-heading"><h2>We help local <span className="outline-word">entrepreneurs</span> &amp;<br/><span className="blue-word">organizations</span> raise funds for <span className="outline-word">projects</span></h2><button className="pill-button" onClick={() => setActive('about')}>Learn More <span className="accent-dot"/></button></div>
        <div className="feature-grid">{features.map(item => <article key={item.id} className={`feature-card ${item.id}`}><img src={item.image} alt={item.id === 'funding' ? 'Creative portrait in a lime-green sweater' : item.id === 'impact' ? 'Hands reaching together over a green landscape' : 'A community member relaxing in a sunlit meadow'} loading="lazy"/><div className="card-tint"/>{item.id !== 'impact' && <span className="card-tag">{item.tag}</span>}<button className="round-button card-arrow" aria-label={`Learn about ${item.title}`} onClick={() => setActive(item.id)}><ArrowUpRight/></button><div className="card-content"><h3>{item.number}/ {item.title === 'Transparent Funding' ? <>Transparent<br/>Funding</> : item.title === 'Inspiration & Impact' ? <>Inspiration<br/>&amp; Impact</> : <>Participation<br/>&amp; Involvement</>}</h3><button className="pill-button explore-button" onClick={() => setActive(item.id)}>Explore <span className="accent-dot"/></button></div>{item.id === 'impact' && <span className="card-tag bottom-tag">{item.tag}</span>}</article>)}</div>
      </section>
      <Dialog open={active !== null} onOpenChange={open => { if (!open) setActive(null); }}><DialogContent className="prospera-dialog"><DialogTitle>{feature ? feature.title : active === 'menu' ? 'Make something happen.' : active === 'join' || active === 'signup' ? 'Your next idea starts here.' : active === 'login' ? 'Welcome back to Prospera.' : active === 'social' ? 'A world of possibility.' : 'Better ideas. Together.'}</DialogTitle><DialogDescription>{feature ? feature.description : active === 'menu' ? 'Explore the possibilities of working together.' : active === 'login' || active === 'signup' ? 'Account access is not enabled on this website.' : 'A place for creators, communities, and ideas that matter.'}</DialogDescription>
        {active === 'menu' ? <nav className="dialog-menu" aria-label="Explore Prospera"><button onClick={() => setActive('about')}>About Prospera <ArrowUpRight/></button>{features.map(item => <button key={item.id} onClick={() => setActive(item.id)}>{item.title}<ArrowUpRight/></button>)}<button onClick={() => setActive('join')}>Join the movement <ArrowRight/></button></nav> : feature ? <><img className="detail-image" src={feature.image} alt={feature.title}/><p className="dialog-body">{feature.body}</p><ul className="detail-points">{feature.points.map(point => <li key={point}><Sparkles size={16}/>{point}</li>)}</ul></> : active === 'join' || active === 'signup' ? <><p className="dialog-body">How would you like to make a difference? Discover a clear path for your idea, or learn how you can help someone else bring theirs to life.</p><div className="join-options"><button onClick={() => setActive('funding')}>I have an idea <ArrowUpRight/></button><button onClick={() => setActive('community')}>I want to get involved <Heart size={19}/></button></div></> : active === 'login' ? <p className="dialog-body">You can explore all of Prospera’s ideas and learn about community participation without an account.</p> : <><p className="dialog-body">Prospera brings people together around ideas worth believing in. We help local entrepreneurs and organizations find inspiration, share their vision, and build a community around meaningful projects.</p><p className="dialog-body">Create with purpose. Support with confidence. Develop something better, together.</p><button className="pill-button dialog-action" onClick={scrollToProjects}>Discover the possibilities <ArrowRight size={18}/></button></>}
      </DialogContent></Dialog>
      {ready && <span className="sr-only" data-testid="page-ready">Prospera is ready</span>}
    </main>
  );
}
