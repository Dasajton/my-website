import { notFound } from "next/navigation";

/** Unbekannte Adressen landen auf der eigenen Fehlerseite statt auf der von Next.js. */
export default function CatchAllPage() {
  notFound();
}
