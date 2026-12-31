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
import zonnebergSlotenmakerImg from "../assets/cases/zonneberg-slotenmaker.webp";
import globoplantesImg from "../assets/cases/globoplantes.webp";
import wurOuderschapsverlofImg from "../assets/cases/wur-ouderschapsverlof.webp";
import debennekamerImg from "../assets/cases/debennekamer.webp";
import bjornosImg from "../assets/cases/bjornos.webp";
import wurKetenImg from "../assets/cases/wur-keten.webp";
import byBrittNailsImg from "../assets/cases/by-britt-nails.webp";
import svnullImg from "../assets/cases/svnull.webp";
import wurOptareImg from "../assets/cases/wur-optare.webp";
import hettraumavoorbijImg from "../assets/cases/hettraumavoorbij.webp";
import socialmediamanagerImg from "../assets/cases/socialmediamanager.webp";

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
    seoTitle: "Vier HR-tools voor Wageningen University & Research",
    metaDescription: "Voor Wageningen University & Research bouwde TwinPixel vier HR-tools. Bekijk de tools voor verlof, ketenbepaling en het vitaliteitspact.",
    description: "Vier tools voor vragen over verlof, tijdelijke contracten en het vitaliteitspact.",
    tags: "Webapps · HR",
    types: [
      "Webapps"
    ],
    featured: true,
    image: wurVitaliteitImg,
    imageAlt: "Simulatietool voor het vitaliteitspact met de invoer en de uitkomst naast elkaar",
    color: "#acd48c",
    tools: [
      {
        label: "Vitaliteitspact",
        url: "https://wurvitaliteitspacttool.netlify.app/",
        image: wurVitaliteitImg
      },
      {
        label: "Ouderschapsverlof",
        url: "https://wurouderschapsverlof.netlify.app/",
        image: wurOuderschapsverlofImg
      },
      {
        label: "Ketenbepaling",
        url: "https://wurketenbepalingstool.netlify.app/",
        image: wurKetenImg
      },
      {
        label: "Verlof bij urenwijziging",
        url: "https://verlofrechtenurenwijzigingwur.netlify.app/",
        image: wurUrenImg
      }
    ],
    question: "Wat gebeurt er met mijn verlof als ik minder ga werken? Wanneer eindigt mijn ouderschapsverlof? Voor medewerkers en HR-adviseurs van Wageningen University & Research hangt het antwoord af van hun eigen situatie.",
    approach: "We bouwden vier aparte tools. Elke tool begint bij één vraag en toont de invoer die daarvoor nodig is. Waar de regeling verschilt, kiezen gebruikers eerst tussen Wageningen University en Wageningen Research.",
    outcome: "Medewerkers kunnen hun werkuren aanpassen en de gevolgen voor hun verlof bekijken. HR-adviseurs kunnen opeenvolgende contractperiodes naast elkaar zetten. De tools zijn beschikbaar in het Nederlands en Engels."
  },
  {
    slug: "meurs-metaaldesign",
    title: "Meurs Metaaldesign",
    seoTitle: "Portfoliowebsite voor Meurs Metaaldesign",
    metaDescription: "Bekijk hoe TwinPixel het maatwerk van Harvey Meurs online laat zien. Van stalen pergola’s en buitenkeukens tot de werkwijze van Meurs Metaaldesign.",
    description: "Een portfolio voor het metalen maatwerk van Harvey Meurs, van pergola tot buitenkeuken.",
    tags: "Webdesign · Portfolio",
    types: [
      "Websites"
    ],
    featured: true,
    image: meursMetaaldesignImg,
    imageAlt: "Homepage van Meurs Metaaldesign met het menu, de kop ‘Jouw idee. Sterk gemaakt.’ en een stalen pergola",
    color: "#e8bf83",
    website: "https://meursmetaaldesign.nl/",
    question: "Een pergola wordt voor één tuin ontworpen. Hoe laat je met afgeronde projecten zien wat er mogelijk is voor iemand met een heel ander huis of een andere tuin?",
    approach: "We combineren foto’s van het werk met uitleg over de maker en zijn werkwijze. Onder ‘Maatwerk’ staan concrete voorbeelden, zoals stalen pergola’s, plantenbakken en buitenkeukens.",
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
    seoTitle: "Website voor By Britt Nails in Wageningen",
    metaDescription: "Voor nagelstudio By Britt Nails in Wageningen combineerde TwinPixel een portfolio met informatie over BIAB, nail art, behandelingen en prijzen.",
    description: "Een portfolio met nail art, behandelingen en prijzen voor een Wageningse nagelstudio.",
    tags: "Webdesign · Wageningen",
    types: [
      "Websites"
    ],
    image: byBrittNailsImg,
    imageAlt: "Homepage van By Britt Nails met het roze logo en voorbeelden van nail art",
    color: "#e4b7df",
    website: "https://bybrittnails.nl/",
    question: "Voor een eerste afspraak wil je weten of de stijl van de nagelstudio bij je past en wat de behandeling kost. De foto’s en de prijslijst zijn daarbij allebei belangrijk.",
    approach: "We gaven Britt en haar werk de hoofdrol. In het portfolio staan voorbeelden van haar nagelontwerpen. Bij de diensten vinden bezoekers uitleg en prijzen voor onder meer BIAB en nail art.",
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
    title: "Zonneberg Slotenmaker",
    seoTitle: "Websites voor Zonneberg in Wageningen en Arnhem",
    metaDescription: "Voor Zonneberg bouwde TwinPixel twee regionale websites. Bekijk hoe klanten in Wageningen en Arnhem de juiste dienst en het lokale telefoonnummer vinden.",
    description: "Twee regionale websites voor wie een slotenmaker zoekt in Wageningen of Arnhem.",
    tags: "Webdesign · Lokale SEO",
    types: [
      "Websites"
    ],
    image: zonnebergSlotenmakerImg,
    imageAlt: "Website van Zonneberg Slotenmaker met de belknop voor Wageningen en een overzicht van diensten",
    color: "#91c9c4",
    regions: [
      {
        label: "Wageningen",
        url: "https://zonnebergslotenmaker.nl/",
        image: zonnebergSlotenmakerImg
      },
      {
        label: "Arnhem",
        url: "https://slotenmakerzonneberg.nl/",
        image: zonnebergArnhemImg
      }
    ],
    question: "Wie buitengesloten is, wil meteen de juiste slotenmaker bellen. Wie een slot wil laten vervangen, wil eerst weten wat het werk inhoudt en welke tarieven gelden.",
    approach: "We maakten voor Wageningen en Arnhem elk een eigen website met een regionaal telefoonnummer. Op beide sites krijgen de belknop en het werkgebied een prominente plek. Voor minder urgente vragen zijn er pagina’s per dienst.",
    outcome: "Een bezoeker op een telefoon kan direct het nummer van de eigen regio bellen. Wie zich eerst wil oriënteren, vindt de diensten, plaatsen en tarieven op dezelfde site."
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
    slug: "wur-optare",
    title: "WUR Optare",
    seoTitle: "Optare rekentool voor WUR in Wageningen",
    metaDescription: "Met de Optare-tool van TwinPixel kunnen WUR-medewerkers keuzes voor reiskosten, fiets, extra verlof en vakbondscontributie doorrekenen.",
    description: "Een rekentool waarmee WUR-medewerkers keuzes in hun arbeidsvoorwaarden verkennen.",
    tags: "Webapp · HR",
    types: [
      "Webapps"
    ],
    image: wurOptareImg,
    imageAlt: "Optare met de keuze voor reiskosten, fiets, extra verlof of vakbondscontributie",
    color: "#a1c9be",
    website: "https://wuroptarerekentool.netlify.app/",
    question: "Wat betekent het financieel als je een fiets of reiskosten uitruilt via Optare? Medewerkers van Wageningen University & Research willen verschillende keuzes kunnen doorrekenen voordat ze een aanvraag doen.",
    approach: "We maakten één rekenomgeving met vier ingangen. De gebruiker kiest voor reiskosten, een fiets, extra verlof of vakbondscontributie. De invoervelden passen zich aan die keuze aan.",
    outcome: "Naast de invoer staat een indicatie van de financiële gevolgen. Medewerkers kunnen bedragen wijzigen en bekijken hoe de uitkomst verandert."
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
    seoTitle: "Website voor technisch vakwerk van De Wet van Staal",
    metaDescription: "Voor De Wet van Staal bracht TwinPixel technisch onderhoud, reparaties en laswerk samen op een zakelijke website met werkvoorbeelden van Harvey Meurs.",
    description: "Een zakelijke website voor technisch onderhoud, reparaties en laswerk.",
    tags: "Webdesign · Techniek",
    types: [
      "Websites"
    ],
    image: dewetvanstaalImg,
    imageAlt: "Website van De Wet van Staal met Harvey Meurs en zijn technische werkzaamheden",
    color: "#d6ae6e",
    website: "https://dewetvanstaal.nl/",
    question: "Een bedrijf dat extra technische capaciteit zoekt, wil weten welke werkzaamheden Harvey Meurs uitvoert en wie er straks op de werkvloer staat.",
    approach: "We koppelden de uitleg over onderhoud, reparaties en laswerk aan voorbeelden uit de praktijk. Harvey staat zelf in beeld en licht op een eigen pagina zijn ervaring toe.",
    outcome: "Een opdrachtgever kan het werk vergelijken met de eigen technische vraag en direct contact leggen met de vakman die de opdracht uitvoert."
  },
  {
    slug: "hettraumavoorbij",
    title: "Het Trauma Voorbij",
    seoTitle: "Online leeromgeving voor Het Trauma Voorbij",
    metaDescription: "Bekijk hoe TwinPixel voor Het Trauma Voorbij het openbare aanbod en de online leeromgeving voor deelnemers met elkaar verbond.",
    description: "Een online community met informatie en videolessen voor volwassenen met een complexe jeugd.",
    tags: "Webdesign · Online leren",
    types: [
      "Websites"
    ],
    image: hettraumavoorbijImg,
    imageAlt: "Startpagina van Het Trauma Voorbij met toegang tot het aanbod en de leeromgeving",
    color: "#9bb9d6",
    website: "https://hettraumavoorbij.nl/",
    question: "Hoe geef je nieuwe bezoekers de ruimte om rustig te ontdekken wat de community biedt, terwijl bestaande deelnemers direct naar hun eigen omgeving willen?",
    approach: "Op het openbare deel van de site staan de achtergrond van de maker, het aanbod en veelgestelde vragen. In het menu hebben aanmelden en inloggen ieder een eigen plek.",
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
    imageAlt: "Homepage van Social Media Manager in de door TwinPixel ontworpen huisstijl",
    color: "#b2b7e5",
    archived: true,
    question: "Hoe zorg je dat bezoekers op de website hetzelfde merk herkennen als in een bericht op sociale media of in een voorstel aan een klant?",
    approach: "We begonnen met het logo, de kleuren en de typografie. Die keuzes legden we vast in een huisstijlgids en pasten we vervolgens toe op de website.",
    outcome: "Het ontwerp bracht de diensten en voorbeelden van het werk samen. Met de huisstijlgids kon het team ook nieuwe uitingen in dezelfde stijl maken."
  },
  {
    slug: "bjornos",
    title: "BJORNOS",
    seoTitle: "Artiestenwebsite voor house-dj BJORNOS uit Utrecht",
    metaDescription: "Voor de Utrechtse house-dj BJORNOS bouwde TwinPixel een artiestenwebsite waarop organisatoren sets kunnen beluisteren en een boeking kunnen aanvragen.",
    description: "Een artiestenwebsite voor een Utrechtse house-dj, met sets en boekingen.",
    tags: "Webdesign · Muziek",
    types: [
      "Websites"
    ],
    image: bjornosImg,
    imageAlt: "Artiestenwebsite van BJORNOS met muziek, een foto van de dj en de knop Book Me",
    color: "#d09b86",
    website: "https://bjornos.nl/",
    question: "Een boekingsaanvraag begint vaak met luisteren. Organisatoren willen weten of de muziek bij hun evenement past en hoe ze de dj kunnen bereiken.",
    approach: "We brachten de muziek van BJORNOS en zijn boekingsknop samen op de homepage. De donkere achtergrond en oranje accenten komen terug op de pagina’s over de artiest en zijn muziek.",
    outcome: "Een organisator kan een set beluisteren, meer lezen over de dj en via ‘Book Me’ een aanvraag doen. Fans kunnen via de site verder naar zijn muziekkanalen."
  },
  {
    slug: "sv-null",
    title: "s.v. NULL",
    seoTitle: "Website voor studievereniging NULL in Ede",
    metaDescription: "Bekijk de website van s.v. NULL, de studievereniging voor HBO-ICT aan de CHE in Ede. TwinPixel gaf de kalender, leden en partners een eigen plek.",
    description: "Een verenigingswebsite voor de studenten van HBO-ICT aan de CHE in Ede.",
    tags: "Webdesign · Onderwijs",
    types: [
      "Websites"
    ],
    image: svnullImg,
    imageAlt: "Zwarte homepage van s.v. NULL met het gele logo en de knop om lid te worden",
    color: "#e5c463",
    website: "https://svnull.nl/",
    question: "Voor nieuwe studenten is de website een eerste kennismaking met de studievereniging. Leden willen vooral weten wanneer de volgende activiteit plaatsvindt.",
    approach: "We plaatsten de kalender in het hoofdmenu en maakten aparte ingangen voor studenten die lid willen worden en bedrijven die de vereniging willen steunen.",
    outcome: "Studenten vinden activiteiten en informatie over hun opleiding op dezelfde plek. Potentiële partners kunnen bekijken met welke bedrijven de vereniging al samenwerkt."
  }
];

export const listedCases = cases.filter(c => !c.unlisted);
