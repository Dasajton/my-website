const projects = "/images/projects";

type ProjectImage = {
  src: string;
  /** Dasselbe Bild im dunklen Modus der App, für die Nachtansicht */
  night?: string;
  width: number;
  height: number;
};

export const images = {
  financepalOverview: {
    src: `${projects}/financepal-uebersicht.webp`,
    night: `${projects}/financepal-uebersicht-nacht.webp`,
    width: 780,
    height: 1650,
  },
  financepalReport: { src: `${projects}/financepal-auswertung.webp`, width: 780, height: 1650 },
  financepalCalendar: {
    src: `${projects}/financepal-kalender.webp`,
    night: `${projects}/financepal-kalender-nacht.webp`,
    width: 780,
    height: 1230,
  },
  financepalHints: {
    src: `${projects}/financepal-hinweise.webp`,
    night: `${projects}/financepal-hinweise-nacht.webp`,
    width: 780,
    height: 846,
  },
  kpiOverview: {
    src: `${projects}/kpi-dashboard-uebersicht.webp`,
    night: `${projects}/kpi-dashboard-uebersicht-nacht.webp`,
    width: 1737,
    height: 843,
  },
  kpiTile: {
    src: `${projects}/kpi-dashboard-kachel.webp`,
    night: `${projects}/kpi-dashboard-kachel-nacht.webp`,
    width: 798,
    height: 420,
  },
  game: { src: `${projects}/a-game.webp`, width: 900, height: 500 },
} satisfies Record<string, ProjectImage>;
