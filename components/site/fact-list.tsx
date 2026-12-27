type Fact = { title: string; text: string };

export function FactList({ facts }: { facts: Fact[] }) {
  return (
    <dl className="grid gap-x-[72px] gap-y-9 md:grid-cols-2">
      {facts.map((fact) => (
        <div key={fact.title}>
          <dt className="mb-1.5 text-2xl leading-tight font-bold tracking-tight">
            {fact.title}
          </dt>
          <dd className="max-w-[30em]">{fact.text}</dd>
        </div>
      ))}
    </dl>
  );
}
