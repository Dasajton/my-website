/** Bricht große Überschriften möglichst zwischen zwei Sätzen um statt mittendrin. */
export function Sentences({ text }: { text: string }) {
  return text.split(/(?<=[.?!])\s+/).map((sentence, index) => (
    <span key={sentence}>
      {index > 0 && " "}
      <span className="inline-block">{sentence}</span>
    </span>
  ));
}
