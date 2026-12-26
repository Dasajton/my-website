export type Localized = { de: string; en: string };

export type RackLink = {
  label: Localized;
  /** Internal paths start with "/" and get the locale prefix. */
  href: string;
};

export type RackScreen = {
  caption: Localized;
  /** Path below /public. Without it the frame says that the picture is missing. */
  src?: string;
};

export type RackUnit = {
  id: string;
  name: string;
  summary: Localized;
  icon?: string;
  /** Short paragraphs: what was wrong, what the project does, one real decision. */
  story: { title: Localized; text: Localized }[];
  /** An ordered process, shown in place of screens. */
  steps?: { title: Localized; text: Localized }[];
  screens?: RackScreen[];
  tech: string;
  links: RackLink[];
};

export const rackUnits: RackUnit[] = [
  {
    id: "physique-tracker",
    name: "Physique Tracker",
    summary: {
      de: "Web-App, mit der Sportler Diät und Aufbau dokumentieren",
      en: "A web app for athletes to document cutting and bulking phases",
    },
    icon: "/images/projects/physique-tracker.png",
    story: [
      {
        title: { de: "Worum es geht", en: "The problem" },
        text: {
          de: "Ob eine Diät wirkt, sieht man am ehesten auf Fotos. Die liegen aber verstreut in der Galerie, das Gewicht steht in einer Notiz und die Körperumfänge gehen ganz verloren.",
          en: "Photos are the best way to see whether a diet works. But they are scattered across the camera roll, the weight sits in a note, and body measurements get lost entirely.",
        },
      },
      {
        title: { de: "Was die App macht", en: "What the app does" },
        text: {
          de: "Bei jedem Check-in trägst du Gewicht, Umfänge und Fotos zusammen ein. Danach legst du zwei beliebige Wochen nebeneinander und siehst den Unterschied.",
          en: "Each check-in records weight, measurements and photos together. Then you put any two weeks side by side and see the difference.",
        },
      },
      {
        title: { de: "Warum kein App Store", en: "Why no app store" },
        text: {
          de: "Der Tracker ist eine Web-App, die sich installieren lässt. So läuft dieselbe Version auf iPhone, Android und Desktop.",
          en: "The tracker is a web app you can install. The same version runs on iPhone, Android and desktop.",
        },
      },
    ],
    screens: [
      { caption: { de: "Foto-Vergleich", en: "Photo comparison" } },
      { caption: { de: "Gewichtsverlauf", en: "Weight chart" } },
    ],
    tech: "Next.js, Supabase, PostgreSQL, Zod, Recharts",
    links: [
      {
        label: { de: "Projekt im Detail", en: "Project details" },
        href: "/projects/physique-tracker",
      },
      {
        label: { de: "App öffnen", en: "Open the app" },
        href: "https://physique-tracker.davidsajitz.de",
      },
    ],
  },
  {
    id: "davidsajitz-de",
    name: "davidsajitz.de",
    summary: {
      de: "Diese Website und der Server, auf dem sie läuft",
      en: "This website and the server it runs on",
    },
    story: [
      {
        title: { de: "Worum es geht", en: "What it is" },
        text: {
          de: "Die Seite liegt nicht bei einem Baukasten, sondern in einem Container auf meinem eigenen Server. Eine Änderung ist ohne Handarbeit online, sobald sie im Hauptzweig landet.",
          en: "This site does not sit on a site builder. It runs in a container on my own server. A change goes live without manual work as soon as it lands on the main branch.",
        },
      },
    ],
    steps: [
      {
        title: { de: "Push auf main", en: "Push to main" },
        text: {
          de: "Der Code liegt öffentlich auf GitHub.",
          en: "The code is public on GitHub.",
        },
      },
      {
        title: { de: "GitHub Actions baut", en: "GitHub Actions builds" },
        text: {
          de: "Heraus kommt ein fertiges Docker-Image.",
          en: "The result is a ready Docker image.",
        },
      },
      {
        title: { de: "Der Server holt es ab", en: "The server pulls it" },
        text: {
          de: "Er lädt das neue Image und startet den Container neu.",
          en: "It downloads the new image and restarts the container.",
        },
      },
      {
        title: { de: "Traefik leitet dich hierher", en: "Traefik routes you here" },
        text: {
          de: "Es kümmert sich um das Zertifikat und die Domain.",
          en: "It takes care of the certificate and the domain.",
        },
      },
    ],
    tech: "Next.js, Docker, GitHub Actions, Traefik, Linux",
    links: [
      {
        label: { de: "Quellcode ansehen", en: "View the source" },
        href: "https://github.com/dasajton/my-website",
      },
    ],
  },
];

/**
 * Blank panels cover the rack spaces that still wait for a project.
 * Replace each one with an entry in rackUnits before this page goes live.
 */
export const rackBlanks: { id: string; label: Localized }[] = [
  {
    id: "blank-3",
    label: { de: "Platzhalter für Projekt 3", en: "Placeholder for project 3" },
  },
  {
    id: "blank-4",
    label: { de: "Platzhalter für Projekt 4", en: "Placeholder for project 4" },
  },
];
