export const company = {
  name: 'BenMar Oy',
  email: 'benita.partanen@benmar.fi',
  phone: '040 559 0598',
  phoneHref: '+358405590598',
  street: 'Kiviniemenkatu 12',
  postal: '33330 Tampere',
  businessId: '3161645-7',
}

export const images = {
  hero: 'https://images.unsplash.com/photo-1688982925699-f46f27cf9447?auto=format&fit=crop&fm=jpg&q=85&w=2400',
  paperwork: 'https://images.unsplash.com/photo-1554224154-22dec7ec8818?auto=format&fit=crop&fm=jpg&q=85&w=1200',
  reports: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&fm=jpg&q=80&w=1200',
  desk: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&fm=jpg&q=80&w=1200',
  locationMap: '/benmar-location-map.png',
}

export const services = [
  { id: 'kirjanpito', title: 'Kirjanpito', copy: '[Kirjanpitopalvelun tarkempi sisältö tulee tähän]', image: images.paperwork, alt: 'Kirjanpitoon liittyviä asiakirjoja työpöydällä' },
  { id: 'laskentatoimi', title: 'Laskentatoimi', copy: '[Yrityksen laskentatoimen palveluiden tarkempi sisältö tulee tähän]', image: images.reports, alt: 'Taloudellisia raportteja ja laskin työpöydällä' },
  { id: 'veroneuvonta', title: 'Veroneuvonta', copy: '[Veroneuvonnan tarkempi sisältö tulee tähän]', image: images.desk, alt: 'Asiakirjoja tarkasteleva henkilö työpöydän äärellä' },
]
