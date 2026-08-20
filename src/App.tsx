import { useEffect } from 'react'
import { BrowserRouter, Link, Route, Routes, useLocation } from 'react-router-dom'
import { company, images, services } from './data'
import { Arrow, ContactButton, ContactModal, Footer, Header, Reveal } from './components'

function ScrollTop() { const { pathname } = useLocation(); useEffect(() => { window.scrollTo(0, 0) }, [pathname]); return null }

function PageIntro({ title, copy }: { title: string, copy: string }) {
  return <section className="page-intro"><div className="page-grid"><Reveal><h1>{title}</h1></Reveal><Reveal className="intro-copy"><p>{copy}</p></Reveal></div><div className="intro-orb" aria-hidden="true" /></section>
}

function ServiceCards() { return <div className="service-grid">{services.map((service) => <Link key={service.id} to={`/palvelut#${service.id}`} className="service-card"><div className="service-image"><img src={service.image} alt={service.alt} loading="lazy" /></div><div className="service-copy"><h3>{service.title}</h3><span className="text-link">Tutustu palveluun <Arrow /></span></div></Link>)}</div> }

const processSteps = [
  { icon: '↗', title: 'Ensimmäinen yhteys', copy: '[Ensimmäisen yhteydenoton ja lähtötilanteen kuvaus tulee tähän]' },
  { icon: '◌', title: 'Aineiston läpikäynti', copy: '[Yhteistyön käynnistymisen ja aineiston käsittelyn tarkempi kuvaus tulee tähän]' },
  { icon: '✓', title: 'Jatkuva yhteistyö', copy: '[Yhteistyön jatkuvan toimintatavan tarkempi kuvaus tulee tähän]' },
]

function Home() {
  return <>
    <section className="hero"><img src={images.hero} alt="Rauhallinen suomalainen järvimaisema" className="hero-image" fetchPriority="high" /><div className="hero-shade" /><div className="hero-content"><p className="hero-name">BenMar Oy</p><h1>Tilitoimisto<wbr />palvelut<br />Tampereella</h1><p className="hero-lead">Laskentatoimen, kirjanpidon ja veroneuvonnan palvelut Tampereella.</p><div className="hero-actions"><ContactButton /><Link className="button button-ghost" to="/palvelut">Tutustu palveluihin <Arrow /></Link></div></div><a href="#meista" className="scroll-cue">Vieritä <span>↓</span></a></section>
    <main>
      <section id="meista" className="section intro-section"><div className="split split-intro"><Reveal><h2>Talouden asioita Tampereelta.</h2></Reveal><Reveal><p className="large-copy">BenMar Oy on vuonna 2020 perustettu tilitoimisto. Yhtiön kotipaikka ja päätoimipaikka ovat Tampereella.</p><p>[Yrityksen tarkempi esittely ja toimintatapa tulee tähän]</p><Link className="text-link" to="/yhteystiedot">Tutustu yhteystietoihin <Arrow /></Link></Reveal></div></section>
      <section className="section services-section"><Reveal><div className="section-heading"><div><h2>Selkeä näkymä<br />palveluihin.</h2></div><Link className="text-link" to="/palvelut">Kaikki palvelut <Arrow /></Link></div></Reveal><Reveal><ServiceCards /></Reveal></section>
      <section className="fact-section"><Reveal><div className="facts"><div><strong>2020</strong><span>Perustettu</span></div><div><strong>5</strong><span>Työntekijää</span></div><div><strong>Tampere</strong><span>Kotipaikka</span></div></div></Reveal></section>
      <section className="section contact-preview"><Reveal><div className="contact-panel"><div><h2>Ota yhteyttä<br />BenMariin.</h2><ContactButton className="button-light" /></div><div className="contact-details"><address>{company.street}<br />{company.postal}</address><a href={`tel:${company.phoneHref}`}>{company.phone}</a><a href={`mailto:${company.email}`}>{company.email}</a><Link className="text-link light-link" to="/yhteystiedot">Katso kaikki yhteystiedot <Arrow /></Link></div><div className="map-tile" aria-label="Sijainti Tampereella"><span>61° 29′ N</span><span>23° 45′ E</span><b>Tampere</b></div></div></Reveal></section>
      <section className="final-cta"><Reveal><ContactButton className="button-dark" /></Reveal></section>
    </main>
  </>
}

function ServicesPage() { return <main><PageIntro title="Taloushallinnon palvelut." copy="BenMar Oy:n toimiala on laskentatoimi, kirjanpito ja veroneuvonta. Tarkempi palvelusisältö täydentyy tähän verkkosivuluonnokseen myöhemmin." /><section className="service-list section">{services.map((service, index) => <Reveal key={service.id}><article id={service.id} className={`service-detail ${index % 2 ? 'reverse' : ''}`}><div className="detail-photo"><img src={service.image} alt={service.alt} loading="lazy" /></div><div className="detail-copy"><span className="detail-number">0{index + 1}</span><h2>{service.title}</h2><p>{index === 0 ? '[Kirjanpitopalvelun sisältö, käytännön toteutus ja tarkempi kuvaus tulee tähän]' : service.copy}</p></div></article></Reveal>)}</section><section className="process-section"><Reveal><h2>Näin yhteistyö etenee</h2></Reveal><div className="process-grid">{processSteps.map((step) => <Reveal key={step.title}><article className="process-card"><div className="process-icon" aria-hidden="true">{step.icon}</div><h3>{step.title}</h3><p>{step.copy}</p></article></Reveal>)}</div></section><section className="final-cta"><Reveal><ContactButton className="button-dark" /></Reveal></section></main> }

function ContactsPage() { return <main><PageIntro title="Yhteys alkaa tästä." copy="BenMar Oy toimii Tampereella. Ota yhteyttä puhelimitse tai sähköpostilla." /><section className="section contact-page-grid"><Reveal><div className="info-block"><address>{company.street}<br />{company.postal}</address><a href={`tel:${company.phoneHref}`}>{company.phone}</a><a href={`mailto:${company.email}`}>{company.email}</a><ContactButton className="button-dark" /></div></Reveal><Reveal><div className="company-data"><div><span>Y-tunnus</span><strong>{company.businessId}</strong></div><div><span>Kotipaikka</span><strong>Tampere</strong></div><div><span>Toimitusjohtaja</span><strong>Benita Marianne Partanen</strong></div><div><span>Työntekijöitä</span><strong>5</strong></div><div><span>Aukioloajat</span><strong>[Aukioloajat tulevat tähän]</strong></div></div></Reveal></section><section className="section location-section"><Reveal><div className="location-card"><div><h2>Kiviniemenkatu 12<br />33330 Tampere</h2><p>Tampere on BenMar Oy:n kotipaikka ja päätoimipaikka.</p></div><div className="map-large"><img src={images.locationMap} alt="Karttanäkymä BenMar Oy:n sijainnista Tampereella" /><a className="map-cta" href="https://www.google.com/maps/search/?api=1&query=Kiviniemenkatu+12%2C+33330+Tampere" target="_blank" rel="noreferrer">Avaa tästä <Arrow /></a></div></div></Reveal></section><section className="final-cta"><Reveal><ContactButton className="button-dark" /></Reveal></section></main> }

function AppLayout() { return <><ScrollTop /><Header /><Routes><Route path="/" element={<Home />} /><Route path="/palvelut" element={<ServicesPage />} /><Route path="/yhteystiedot" element={<ContactsPage />} /><Route path="*" element={<Home />} /></Routes><Footer /><ContactModal /></> }
export default function App() { return <BrowserRouter><AppLayout /></BrowserRouter> }
