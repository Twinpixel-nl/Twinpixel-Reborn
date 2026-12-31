import meursMetaaldesignImg from "../assets/cases/meurs-metaaldesign.webp";
import corecaseImg from "../assets/cases/corecase.webp";
import creationsByJolanImg from "../assets/cases/creations-by-jolan.webp";
import stadspartijwageningenImg from "../assets/cases/stadspartijwageningen.webp";
import dewetvanstaalImg from "../assets/cases/dewetvanstaal.webp";
import wurUrenImg from "../assets/cases/wur-uren.webp";
import jongerenraadwageningenImg from "../assets/cases/jongerenraadwageningen.webp";
import heldenzorgImg from "../assets/cases/heldenzorg.webp";
import wurVitaliteitImg from "../assets/cases/wur-vitaliteit.webp";
import zonnebergArnhemImg from "../assets/cases/zonneberg-arnhem.webp";
import voet4uImg from "../assets/cases/voet4u.webp";
import globoplantesImg from "../assets/cases/globoplantes.webp";
import wurOuderschapsverlofImg from "../assets/cases/wur-ouderschapsverlof.webp";
import debennekamerImg from "../assets/cases/debennekamer.webp";
import bjornosImg from "../assets/cases/bjornos.webp";
import wurKetenImg from "../assets/cases/wur-keten.webp";
import byBrittNailsImg from "../assets/cases/by-britt-nails.webp";
import svnullImg from "../assets/cases/svnull.webp";
import wurOptareImg from "../assets/cases/wur-optare.webp";
import hettraumavoorbijImg from "../assets/cases/hettraumavoorbij.webp";
import socialmediamanagerImg from "../assets/cases/socialmediamanager.jpg";

// The order here is also the order on /cases/.
export const cases = [
  {
    slug: "heldenzorg",
    title: "HeldenZorg",
    seoTitle: "Website voor teamtrainingen van HeldenZorg",
    metaDescription: "Hoe vind je als zorgteam een passende training? Bekijk hoe TwinPixel het aanbod, de trainers en ervaringen samenbracht op de website van HeldenZorg.",
    description: "Een trainingswebsite voor zorgteams die onder druk samenwerken.",
    tags: "Webdesign · Zorg",
    types: [
      "Websites"
    ],
    featured: true,
    image: heldenzorgImg,
    imageAlt: "Een operatieteam en de knop voor een kennismaking op de homepage van HeldenZorg",
    color: "#9adbd1",
    website: "https://heldenzorg.nl/",
    question: "Een zorgprofessional wil weten wat er tijdens een training gebeurt. Een leidinggevende wil vooral weten of die training past bij het team. Hoe geef je beiden een goed antwoord?",
    approach: "We gaven ‘Wat we bieden’ en ‘Voor wie’ elk een eigen plek in het menu. Bezoekers kunnen beginnen bij een training of juist bij hun eigen rol in de zorg.",
    outcome: "Teams kunnen de aanpak van Laura van Haaften bekijken, ervaringen lezen en een kennismaking aanvragen. Via het CMS kan HeldenZorg zelf nieuwe artikelen publiceren."
  },
  {
    slug: "wur-hr-tools",
    title: "WUR HR-tools",
    seoTitle: "Vijf HR-rekentools voor Wageningen University & Research",
    metaDescription: "TwinPixel bouwde vijf HR-tools voor Wageningen University & Research. Bekijk Optare en de rekentools voor verlof, tijdelijke contracten en het vitaliteitspact.",
    description: "Vijf rekentools voor medewerkers en HR-adviseurs van Wageningen University & Research.",
    tags: "Webapps · HR",
    types: ["Webapps"],
    featured: true,
    image: wurVitaliteitImg,
    imageAlt: "Simulatietool voor het vitaliteitspact met de invoer en de uitkomst naast elkaar",
    color: "#acd48c",
    tools: [
      {
        id: "optare",
        label: "Optare",
        description: "Wat betekent het voor mijn nettoloon als ik een fiets aanschaf via Optare? Medewerkers kunnen de uitruil van een fiets, reiskosten, extra verlof of vakbondscontributie doorrekenen. Naast de invoer zien ze een indicatie van het financiële effect.",
        url: "https://wuroptarerekentool.netlify.app/",
        image: wurOptareImg,
        alt: "Optare met de keuze voor reiskosten, fiets, extra verlof of vakbondscontributie"
      },
      {
        id: "vitaliteitspact",
        label: "Vitaliteitspact",
        description: "Medewerkers vullen hun werkuren, salarisschaal en inkomen in om te zien wat een variant van het vitaliteitspact voor hen betekent.",
        url: "https://wurvitaliteitspacttool.netlify.app/",
        image: wurVitaliteitImg,
        alt: "Keuze tussen WU en WR met de berekening voor een variant van het vitaliteitspact"
      },
      {
        id: "ouderschapsverlof",
        label: "Ouderschapsverlof",
        description: "Op basis van het resterende verlof en de opname per week berekent de tool hoelang het verlof nog duurt en wanneer het naar verwachting eindigt.",
        url: "https://wurouderschapsverlof.netlify.app/",
        image: wurOuderschapsverlofImg,
        alt: "Invoervelden voor de resterende verlofuren, de wekelijkse opname en de startdatum"
      },
      {
        id: "ketenbepaling",
        label: "Ketenbepaling",
        description: "HR-adviseurs voeren tijdelijke contracten en onderbrekingen in om te bekijken welke periodes samen een keten vormen.",
        url: "https://wurketenbepalingstool.netlify.app/",
        image: wurKetenImg,
        alt: "Overzicht van tijdelijke contractperiodes met begin- en einddatums"
      },
      {
        id: "verlof-bij-urenwijziging",
        label: "Verlof bij urenwijziging",
        description: "Als iemand meer of minder gaat werken, laat de tool zien wat de verschillende contractperiodes betekenen voor de verlofuren in dat jaar.",
        url: "https://verlofrechtenurenwijzigingwur.netlify.app/",
        image: wurUrenImg,
        alt: "Contractgegevens per periode en de bijbehorende verlofrechten"
      }
    ],
    question: "Wat gebeurt er met mijn verlof als ik minder ga werken? En wat levert het op als ik via mijn werkgever een fiets aanschaf? Voor medewerkers van Wageningen University & Research hangt het antwoord af van hun contract en de keuzes die ze maken.",
    approach: "We bouwden voor elke regeling een aparte webapp. De gebruiker begint met de gegevens die voor die berekening nodig zijn. Waar de regels verschillen, vraagt de tool eerst of iemand bij Wageningen University of Wageningen Research werkt.",
    outcome: "Medewerkers kunnen zelf verschillende keuzes vergelijken. Zo zien ze bij Optare wat een ander bedrag doet met de uitkomst. HR-adviseurs kunnen met de ketentool nagaan hoe tijdelijke contracten op elkaar aansluiten."
  },
  {
    slug: "meurs-metaaldesign",
    title: "Meurs Metaaldesign",
    seoTitle: "Huisstijl en portfolio voor Meurs Metaaldesign",
    metaDescription: "Voor Meurs Metaaldesign ontwierp TwinPixel een huisstijl en portfoliowebsite. Bekijk hoe Harvey Meurs zijn stalen pergola’s en buitenkeukens laat zien.",
    description: "Een portfolio voor het metalen maatwerk van Harvey Meurs, van pergola tot buitenkeuken.",
    tags: "Huisstijl · Webdesign",
    types: [
      "Websites",
      "Huisstijl"
    ],
    featured: true,
    image: meursMetaaldesignImg,
    imageAlt: "Homepage van Meurs Metaaldesign met het menu, de kop ‘Jouw idee. Sterk gemaakt.’ en een stalen pergola",
    color: "#e8bf83",
    website: "https://meursmetaaldesign.nl/",
    question: "Een pergola wordt voor één tuin ontworpen. Hoe laat je met afgeronde projecten zien wat er mogelijk is voor iemand met een heel ander huis of een andere tuin?",
    approach: "Voor de huisstijl kozen we stevige zwarte letters en goudgele accenten. De dunne lijn rond het beeldmerk komt terug in de contactknop. Op de lichte pagina’s krijgen de foto’s van het staalwerk alle ruimte.",
    outcome: "Bezoekers kunnen ideeën opdoen, lezen hoe Harvey van een schets tot een eindproduct komt en vanuit hetzelfde menu hun eigen plan bespreken."
  },
  {
    slug: "globoplantes",
    title: "Glob’O’Plantes",
    seoTitle: "Meertalige website voor Glob’O’Plantes",
    metaDescription: "Voor plantenexporteur Glob’O’Plantes bouwde TwinPixel een website in vier talen, met een directe link naar de webshop voor inkopers in Europa.",
    description: "Een viertalige website voor een plantenexporteur met klanten in heel Europa.",
    tags: "Webdesign · Meertalig",
    types: [
      "Websites"
    ],
    image: globoplantesImg,
    imageAlt: "Website van Glob’O’Plantes met een kas, taalkeuze en toegang tot de webshop",
    color: "#bfce89",
    website: "https://globoplantes.nl/",
    question: "Een inkoper in Frankrijk wil weten wat de exporteur kan leveren. Een vaste klant wil direct naar de webshop. Hoe bedien je beide bezoekers in hun eigen taal?",
    approach: "We maakten de website in het Nederlands, Frans, Engels en Duits. De taalkeuze en de link naar de webshop staan in de navigatie, ook als je op een andere pagina binnenkomt.",
    outcome: "Nieuwe klanten kunnen de werkwijze van Glob’O’Plantes lezen en contact opnemen met het team. Wie al bestelt, gaat rechtstreeks naar de bestaande bestelomgeving."
  },
  {
    slug: "corecase",
    title: "CoreCase",
    seoTitle: "Website voor leiderschap en teams van CoreCase",
    metaDescription: "Bekijk hoe TwinPixel de website van CoreCase indeelde rond vijf thema’s, met ruimte voor artikelen over leiderschap, teams en verandering.",
    description: "Een website over leiderschap en teamontwikkeling met een eigen plek voor artikelen.",
    tags: "Webdesign · Organisatieontwikkeling",
    types: [
      "Websites"
    ],
    image: corecaseImg,
    imageAlt: "CoreCase met de vijf thema’s in het menu en een foto van een teamgesprek",
    color: "#8bb7e5",
    website: "https://corecase.nl/",
    question: "Iemand die hulp zoekt bij een verandering binnen een team, weet vaak nog niet welke vorm van begeleiding past. Waar begint zo’n bezoeker?",
    approach: "We deelden het werk van CoreCase in vijf thema’s in. Leiderschap, organisatie, strategie, teamontwikkeling en veranderen hebben elk een eigen pagina. De artikelen staan bij elkaar onder Core Conversations.",
    outcome: "Bezoekers kunnen beginnen met een herkenbaar vraagstuk en verder lezen over de aanpak van CoreCase. Het team kan via het CMS zelf artikelen toevoegen."
  },
  {
    slug: "by-britt-nails",
    title: "By Britt Nails",
    seoTitle: "Huisstijl en website voor By Britt Nails in Wageningen",
    metaDescription: "Bekijk de huisstijl en website die TwinPixel ontwierp voor By Britt Nails in Wageningen. Van het roze logo tot een portfolio met nail art en een prijslijst.",
    description: "Een portfolio met nail art, behandelingen en prijzen voor een Wageningse nagelstudio.",
    tags: "Huisstijl · Webdesign",
    types: [
      "Websites",
      "Huisstijl"
    ],
    image: byBrittNailsImg,
    imageAlt: "Homepage van By Britt Nails met het roze logo en voorbeelden van nail art",
    color: "#e4b7df",
    website: "https://bybrittnails.nl/",
    question: "Voor een eerste afspraak wil je weten of de stijl van de nagelstudio bij je past en wat de behandeling kost. De foto’s en de prijslijst zijn daarbij allebei belangrijk.",
    approach: "We ontwierpen een huisstijl rond het roze logo van By Britt Nails. In het portfolio staan Britts nagelontwerpen centraal. Op de dienstenpagina kunnen klanten de behandelingen en prijzen voor onder meer BIAB en nail art vergelijken.",
    outcome: "Klanten kunnen een ontwerp uitkiezen, de bijbehorende behandeling opzoeken en bij Britt terecht voor een afspraak in Wageningen."
  },
  {
    slug: "de-bennekamer",
    title: "De Bennekamer",
    seoTitle: "Website voor vergaderlocatie De Bennekamer",
    metaDescription: "Bekijk hoe TwinPixel de sfeer van vergaderlocatie De Bennekamer in Bennekom online laat zien, met praktische informatie, tarieven en offerteaanvragen.",
    description: "Een kijkje in een landelijke vergaderlocatie aan de rand van de Veluwe.",
    tags: "Webdesign · Bennekom",
    types: [
      "Websites"
    ],
    image: debennekamerImg,
    imageAlt: "Website van De Bennekamer met de vergaderruimte en de offerteknop",
    color: "#cac3a7",
    website: "https://debennekamer.nl/",
    question: "Wie een vergaderdag organiseert, zoekt sfeer én praktische informatie. Past de groep in de ruimte, wat is er aanwezig en wat kost een dagdeel?",
    approach: "Op de homepage laten we de locatie in Bennekom zien. We gaven de vergaderruimte en de tarieven elk een eigen pagina en plaatsten de mogelijkheid om een offerte aan te vragen direct bij de introductie.",
    outcome: "Een organisator kan de locatie op afstand bekijken, de kosten nagaan en vervolgens een aanvraag doen voor de eigen groep."
  },
  {
    slug: "zonneberg-slotenmaker",
    title: "Slotenmaker Zonneberg",
    seoTitle: "Website voor Slotenmaker Zonneberg in Arnhem",
    metaDescription: "Bekijk hoe TwinPixel voor Slotenmaker Zonneberg in Arnhem een mobiele website maakte met een directe belknop, lokale diensten en duidelijke tarieven.",
    description: "Een website voor spoedhulp en slotenservice in Arnhem en omgeving.",
    tags: "Webdesign · Lokale SEO",
    types: ["Websites"],
    image: zonnebergArnhemImg,
    imageAlt: "Homepage van Slotenmaker Zonneberg met de belknop voor Arnhem en een close-up van een deurslot",
    color: "#e8c780",
    website: "https://slotenmakerzonneberg.nl/",
    question: "Wie in Arnhem voor een dichte deur staat, zoekt op de telefoon een slotenmaker die meteen bereikbaar is. Wie een slot wil laten vervangen, wil eerst weten wat het werk inhoudt en hoeveel het kost. Hoe help je beide bezoekers?",
    approach: "We zetten de bereikbaarheid en het Arnhemse telefoonnummer bovenaan de pagina. De belknop is direct te gebruiken op een telefoon. In het menu kregen de diensten, het werkgebied en de tarieven een eigen plek.",
    outcome: "Bij spoed kan iemand vanaf de homepage direct bellen. Voor een geplande klus kan een bezoeker eerst de dienst opzoeken, controleren of Zonneberg in de buurt werkt en de tarieven bekijken."
  },
  {
    slug: "jongerenraad-wageningen",
    title: "Jongerenraad Wageningen",
    seoTitle: "Huisstijl en website voor Jongerenraad Wageningen",
    metaDescription: "Van een nieuw logo tot een plek om ideeën te delen. Bekijk de huisstijl en website die TwinPixel maakte voor de Jongerenraad Wageningen.",
    description: "Een eigen gezicht en een plek waar jongeren ideeën voor Wageningen kunnen delen.",
    tags: "Huisstijl · Webdesign",
    types: [
      "Websites",
      "Huisstijl"
    ],
    image: jongerenraadwageningenImg,
    imageAlt: "Website van de Jongerenraad met een luchtfoto van Wageningen en een knop om een idee te delen",
    color: "#93d6af",
    website: "https://jrwageningen.nl/",
    question: "Hoe maak je voor jongeren duidelijk wat de raad doet en hoe ze zelf kunnen meepraten over de stad?",
    approach: "We ontwierpen een logo en een huisstijl voor de Jongerenraad. Op de homepage staan twee acties centraal. Je kunt een idee delen of kijken wanneer je bij een vergadering kunt aansluiten.",
    outcome: "Jongeren zien welke thema’s in Wageningen spelen, wie er in de raad zitten en waar ze met hun eigen voorstel terechtkunnen."
  },
  {
    slug: "creations-by-jolan",
    title: "Creations by Jolan",
    seoTitle: "Online catalogus voor Creations by Jolan",
    metaDescription: "Bekijk hoe de catalogus van Creations by Jolan werkt. TwinPixel gaf nieuwe collecties en aanvragen voor eerdere hobbyartikelen elk een eigen plek.",
    description: "Een online catalogus voor stempels, papier en creatieve materialen uit eerdere collecties.",
    tags: "Webdesign · Catalogus",
    types: [
      "Websites"
    ],
    image: creationsByJolanImg,
    imageAlt: "Homepage van Creations by Jolan met aparte ingangen voor nieuwe en eerdere collecties",
    color: "#d8cba9",
    website: "https://creationsbyjolan.nl/",
    question: "De nieuwste hobbyartikelen staan in een catalogus. Van oudere collecties zijn soms nog losse producten beschikbaar. Hoe laat je dat verschil zien voordat iemand een bestelling verwacht?",
    approach: "We maakten twee ingangen op de homepage. Voor nieuwe producten blader je door de actuele catalogus. Bij eerdere collecties kun je artikelen verzamelen in een winkelmandje.",
    outcome: "Bezoekers kunnen hun selectie in één keer vrijblijvend aanvragen. Jolan kan daarna laten weten welke materialen nog beschikbaar zijn."
  },
  {
    slug: "de-wet-van-staal",
    title: "De Wet van Staal",
    seoTitle: "Huisstijl en website voor De Wet van Staal",
    metaDescription: "TwinPixel ontwierp de huisstijl en website van De Wet van Staal. Bekijk hoe Harvey Meurs zijn werk in technisch onderhoud, reparatie en laswerk presenteert.",
    description: "Een zakelijke website voor technisch onderhoud, reparaties en laswerk.",
    tags: "Huisstijl · Webdesign",
    types: [
      "Websites",
      "Huisstijl"
    ],
    image: dewetvanstaalImg,
    imageAlt: "Website van De Wet van Staal met Harvey Meurs en zijn technische werkzaamheden",
    color: "#d6ae6e",
    website: "https://dewetvanstaal.nl/",
    question: "Een bedrijf dat extra technische capaciteit zoekt, wil weten welke werkzaamheden Harvey Meurs uitvoert en wie er straks op de werkvloer staat.",
    approach: "In de huisstijl van De Wet van Staal combineren we een donkere achtergrond met witte koppen en goudgele contactknoppen. Naast de werkzaamheden staat een portret van Harvey. Zo zien bedrijven meteen wie ze inschakelen.",
    outcome: "Een opdrachtgever kan het werk vergelijken met de eigen technische vraag en direct contact leggen met de vakman die de opdracht uitvoert."
  },
  {
    slug: "hettraumavoorbij",
    title: "Het Trauma Voorbij",
    seoTitle: "Huisstijl en leeromgeving voor Het Trauma Voorbij",
    metaDescription: "Voor Het Trauma Voorbij ontwierp TwinPixel een rustige huisstijl en een website waar bezoekers de community leren kennen en deelnemers hun videolessen vinden.",
    description: "Een online community met informatie en videolessen voor volwassenen met een complexe jeugd.",
    tags: "Huisstijl · Webdesign",
    types: [
      "Websites",
      "Huisstijl"
    ],
    image: hettraumavoorbijImg,
    imageAlt: "Startpagina van Het Trauma Voorbij met toegang tot het aanbod en de leeromgeving",
    color: "#9bb9d6",
    website: "https://hettraumavoorbij.nl/",
    question: "Hoe geef je nieuwe bezoekers de ruimte om rustig te ontdekken wat de community biedt, terwijl bestaande deelnemers direct naar hun eigen omgeving willen?",
    approach: "Voor de huisstijl kozen we zachte blauwtinten en een boom als beeldmerk. Op de homepage sluit de bosfoto daarop aan. Via het menu kunnen bezoekers het aanbod verkennen en deelnemers meteen inloggen.",
    outcome: "Nieuwe bezoekers kunnen zich eerst inlezen. Deelnemers gaan via hun account naar het lesmateriaal en de beheerder kan zelf video’s en cursussen toevoegen."
  },
  {
    slug: "stadspartij-wageningen",
    title: "Stadspartij Wageningen",
    seoTitle: "Website voor Stadspartij Wageningen",
    metaDescription: "Op de website van Stadspartij Wageningen komen lokaal nieuws, fractieleden en verkiezingen samen. Bekijk het ontwerp en de aanpak van TwinPixel.",
    description: "Lokaal nieuws, de fractie en het verkiezingsprogramma op één plek.",
    tags: "Webdesign · Lokale politiek",
    types: [
      "Websites"
    ],
    image: stadspartijwageningenImg,
    imageAlt: "Homepage van Stadspartij Wageningen met het stadscentrum en links naar de fractie en het nieuws",
    color: "#d8a19a",
    website: "https://stadspartijwageningen.nl/",
    question: "Een inwoner wil een raadslid bereiken, een bericht over de eigen buurt terugvinden of het verkiezingsprogramma lezen. Die informatie moest ook buiten verkiezingstijd makkelijk te vinden zijn.",
    approach: "We gaven de fractie, het nieuws en de verkiezingen afzonderlijke plekken in de navigatie. Onder verkiezingen staan het programma en de kandidaten bij elkaar.",
    outcome: "De partij kan nieuwe berichten publiceren terwijl informatie over de fractie en de standpunten bereikbaar blijft via het hoofdmenu."
  },
  {
    slug: "voet4u",
    title: "Voet 4 U",
    seoTitle: "Website voor voetreflexpraktijk Voet 4 U in Randwijk",
    metaDescription: "Voor de praktijk van Voet 4 U in Randwijk maakte TwinPixel een website met informatie over voetreflextherapie, andere behandelingen en tarieven.",
    description: "Een praktijkwebsite voor voetreflextherapie in Randwijk, met behandelingen en tarieven.",
    tags: "Webdesign · Praktijk",
    types: [
      "Websites"
    ],
    image: voet4uImg,
    imageAlt: "Website van Voet 4 U met een foto van de behandelruimte in Randwijk",
    color: "#e4c4ae",
    website: "https://voet4u.nl/",
    question: "Wie voor het eerst een afspraak overweegt, wil weten wat er tijdens een behandeling gebeurt en bij wie je terechtkomt.",
    approach: "We laten de praktijkruimte van Anja Jonker al op de homepage zien. In het menu staan de behandelingen, een persoonlijke introductie en de tarieven naast elkaar.",
    outcome: "Bezoekers kunnen zich verdiepen in voetreflextherapie, cupping of ooracupunctuur, de prijzen bekijken en contact opnemen voor een afspraak in Randwijk."
  },
  {
    slug: "social-media-manager",
    title: "Social Media Manager",
    seoTitle: "Logo, huisstijl en website voor Social Media Manager",
    metaDescription: "Bekijk het oorspronkelijke ontwerp van TwinPixel voor Social Media Manager, van de eerste keuzes voor logo en typografie tot de complete website.",
    description: "Van logo en huisstijlgids tot een website voor professioneel socialmediabeheer.",
    tags: "Huisstijl · Webdesign · Archief",
    types: [
      "Websites",
      "Huisstijl"
    ],
    image: socialmediamanagerImg,
    imageAlt: "Homepage van Social Media Manager met een teamfoto, donkerblauw menu en paarse knop voor een kennismaking",
    color: "#c1a8e8",
    archived: true,
    question: "Hoe zorg je dat bezoekers op de website hetzelfde merk herkennen als in een bericht op sociale media of in een voorstel aan een klant?",
    approach: "We legden het logo, de kleuren en de typografie vast in een huisstijlgids. Op de website combineerden we het donkerblauwe menu met een grote teamfoto en een paarse knop voor een kennismaking.",
    outcome: "Het ontwerp bracht de diensten en voorbeelden van het werk samen. Met de huisstijlgids kon het team ook nieuwe uitingen in dezelfde stijl maken."
  },
  {
    slug: "bjornos",
    title: "BJORNOS",
    seoTitle: "Huisstijl en artiestenwebsite voor dj BJORNOS",
    metaDescription: "Bekijk de huisstijl en artiestenwebsite van BJORNOS. TwinPixel gaf de Utrechtse house-dj een eigen plek voor zijn muziek, sets en boekingen.",
    description: "Een artiestenwebsite voor een Utrechtse house-dj, met sets en boekingen.",
    tags: "Huisstijl · Webdesign",
    types: [
      "Websites",
      "Huisstijl"
    ],
    image: bjornosImg,
    imageAlt: "Artiestenwebsite van BJORNOS met muziek, een foto van de dj en de knop Book Me",
    color: "#d09b86",
    website: "https://bjornos.nl/",
    question: "Een boekingsaanvraag begint vaak met luisteren. Organisatoren willen weten of de muziek bij hun evenement past en hoe ze de dj kunnen bereiken.",
    approach: "We ontwierpen voor BJORNOS een donkere huisstijl met oranje accenten. Op de homepage staan zijn muziek en de knop ‘Book Me’ bij elkaar. Zo kunnen organisatoren na het luisteren meteen een boeking aanvragen.",
    outcome: "Organisatoren vinden de sets, achtergrond van de dj en boekingsinformatie op één plek. Fans kunnen via de site verder naar zijn muziekkanalen."
  },
  {
    slug: "sv-null",
    title: "s.v. NULL",
    seoTitle: "Huisstijl en website voor s.v. NULL in Ede",
    metaDescription: "TwinPixel ontwierp de huisstijl en website van s.v. NULL, de studievereniging voor HBO-ICT aan de CHE in Ede. Bekijk de agenda en de pagina’s voor leden en partners.",
    description: "Een verenigingswebsite voor de studenten van HBO-ICT aan de CHE in Ede.",
    tags: "Huisstijl · Webdesign",
    types: [
      "Websites",
      "Huisstijl"
    ],
    image: svnullImg,
    imageAlt: "Zwarte homepage van s.v. NULL met het gele logo en de knop om lid te worden",
    color: "#e5c463",
    website: "https://svnull.nl/",
    question: "Voor nieuwe studenten is de website een eerste kennismaking met de studievereniging. Leden willen vooral weten wanneer de volgende activiteit plaatsvindt.",
    approach: "Voor de huisstijl van s.v. NULL kozen we geel op zwart. Het gele logo valt op tegen de donkere achtergrond. We gaven de kalender een vaste plek in het menu en maakten aparte pagina’s voor nieuwe leden en partners.",
    outcome: "Studenten vinden activiteiten en informatie over hun opleiding op dezelfde plek. Potentiële partners kunnen bekijken met welke bedrijven de vereniging al samenwerkt."
  }
];

export const listedCases = cases.filter(c => !c.unlisted);
