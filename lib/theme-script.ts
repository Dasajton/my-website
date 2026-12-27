/**
 * Bewusst eine eigene Datei ohne "use client". Käme das Skript aus theme-toggle.tsx,
 * müsste React im <head> auf eine nachgeladene Datei warten und baute die Seite dann
 * manchmal neu auf (React-Fehler 418).
 */
export const themeStorageKey = "ansicht";

/**
 * Läuft im <head>, bevor etwas gezeichnet wird. So blitzt beim Laden nie kurz
 * der Tag auf. Ohne gespeicherte Wahl bleibt es immer beim Tag.
 */
export const themeScript = `try{if(localStorage.getItem("${themeStorageKey}")==="night")document.documentElement.dataset.theme="night"}catch{}`;
