/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
}

module.exports = {
  nextConfig,
  images: {
    domains: [
      'media.graphassets.com'
    ]
  },
  async redirects() {
    return [
      {
        source: "/fahrschule-erfurt.html",
        destination: "/fahrschule",
        permanent: true,
      },
      {
        source: "/fahrschule-erfurt/fahrlehrer-ausbildung.html",
        destination: "/kurs/fahrlehrerausbildung",
        permanent: true,
      },
      {
        source: "/kontakt.html",
        destination: "/kontakt",
        permanent: true,
      },
      {
        source: "/aktivierungscenter/aktivierungsmassnahme-gastronomie.html",
        destination: "/kurs/aktivierungsmassnahme-gastronomie",
        permanent: true,
      },
      {
        source: "/kurse/umschulung-ausbildung-berufskraftfahrer-in.html",
        destination: "/kurs/eu-berufskraftfahrer-in-im-personenverkehr",
        permanent: true,
      },
      {
        source: "/bildungsakademie-erfurt/weiterbildung.html",
        destination: "/weiterbildung",
        permanent: true,
      },
      {
        source: "/kurse.html",
        destination: "/kurse",
        permanent: true,
      },
      {
        source: "/bildungsakademie-erfurt/umschulung.html",
        destination: "/umschulung",
        permanent: true,
      },
      {
        source: "/aktivierungscenter/job-coaching.html",
        destination: "/job-coaching",
        permanent: true,
      },
      {
        source: "/aktivierungscenter/bewerbungstraining.html",
        destination: "/kurs/bewerbungstraining",
        permanent: true,
      },
      {
        source: "/datenschutz.html",
        destination: "/datenschutz",
        permanent: true,
      },
      {
        source: "/bildungsakademie-erfurt.html",
        destination: "/uber-uns",
        permanent: true,
      },
      {
        source: "/arbeitsvermittlung/arbeitsvermittlungsgutschein.html",
        destination: "/arbeitsvermittlung",
        permanent: true,
      },
      {
        source: "/impressum.html",
        destination: "/impressum",
        permanent: true,
      },
      {
        source: "/sprachen-lernen.html",
        destination: "/kategorie/sprache",
        permanent: true,
      },
      {
        source: "/sprachen-lernen/deutsch.html",
        destination: "/deutsch",
        permanent: true,
      },
      {
        source: "/aktivierungscenter.html",
        destination: "/kategorie/aktivierungscenter",
        permanent: true,
      },
      {
        source: "/aktivierungscenter/begleitung-und-coaching.html",
        destination: "/kurs/motivations-coaching",
        permanent: true,
      },
      {
        source: "/existenzgruendung-beratung.html",
        destination: "/beratung",
        permanent: true,
      },
      {
        source: "/arbeitsvermittlung.html",
        destination: "/arbeitsvermittlung",
        permanent: true,
      },
      {
        source: "/sprachen-lernen/englisch-privat-beruf.html",
        destination: "/englisch",
        permanent: true,
      },
      {
        source:
          "/aktivierungscenter/stabilisierung-in-eine-beschaeftigung.html",
        destination: "/stabilisierung-in-eine-beschaftigung",
        permanent: true,
      },
      {
        source: "/arbeitsvermittlung/bildungsgutschein.html",
        destination: "/bildungsgutschein",
        permanent: true,
      },
      {
        source: "/kurse/eu-mobile-pflegekraft-mit-fahrerlaubnis-klasse-b.html",
        destination: "/kurs/eu-mobile-pflegekraft-mit-fuehrerschein-klasse-b",
        permanent: true,
      },
      {
        source: "/kurs-themen/sprachkurse.html",
        destination: "/kategorie/sprache",
        permanent: true,
      },
      {
        source:
          "/kurse/vorbereitungslehrgang-bueromanagement-industriekaufmann.html",
        destination:
          "/kurs/vorbereitungslehrgang-fur-buromanagement-industriekaufmann",
        permanent: true,
      },
      {
        source: "/kurse/fahrschulbetriebswirtschaft.html",
        destination: "/kurs/fahrschulbetriebswirtschaft-bwl",
        permanent: true,
      },
      {
        source: "/kurs-themen/existenzgruendungberatung.html",
        destination: "/kurs/existenzgrundung",
        permanent: true,
      },
      {
        source: "/kurse/lkw-fuehrerschein-schnellkurs-c-ce.html",
        destination: "/kurs/lkw-fuhrerschein-schnellkurs-c-ce",
        permanent: true,
      },
      {
        source: "/kurse/umschulung-ausbildung-berufskraftfahrer-in.html",
        destination: "/kurs/eu-berufskraftfahrer-in-im-personenverkehr",
        permanent: true,
      },
      {
        source: "/kurse/englisch-im-beruf-business-english.html",
        destination: "/englisch",
        permanent: true,
      },
      {
        source: "/arbeitsvermittlung/arbeitsvermittlungsgutschein.html",
        destination: "/vermittlungsgutschein",
        permanent: true,
      },
    ];
  }
}
