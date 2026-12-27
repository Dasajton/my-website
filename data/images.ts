const projects = "/images/projects";

export const images = {
  financepalOverview: { src: `${projects}/financepal-uebersicht.webp`, width: 780, height: 1650 },
  financepalReport: { src: `${projects}/financepal-auswertung.webp`, width: 780, height: 1650 },
  financepalCalendar: { src: `${projects}/financepal-kalender.webp`, width: 780, height: 1230 },
  financepalHints: { src: `${projects}/financepal-hinweise.webp`, width: 780, height: 846 },
  kpiOverview: { src: `${projects}/kpi-dashboard-uebersicht.webp`, width: 1737, height: 843 },
  kpiTile: { src: `${projects}/kpi-dashboard-kachel.webp`, width: 798, height: 420 },
  game: { src: `${projects}/a-game.webp`, width: 900, height: 500 },
} as const;
