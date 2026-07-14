import type { PolicyPageContent } from "@/lib/policies";

function formatPolicyDate(date?: string) {
  if (!date) return null;
  const parsed = new Date(`${date}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return date;

  return new Intl.DateTimeFormat("en-NG", {
    month: "long",
    day: "numeric",
    year: "numeric"
  }).format(parsed);
}

export function PolicyPageTemplate({ page }: { page: PolicyPageContent }) {
  const lastUpdated = formatPolicyDate(page.lastUpdated);

  return (
    <main className="container-page py-12">
      <article className="max-w-3xl">
        <p className="text-sm font-semibold text-primary">Policy</p>
        <h1 className="mt-2 text-4xl font-semibold tracking-tight">{page.title}</h1>
        {lastUpdated || page.version ? (
          <div className="mt-4 flex flex-wrap gap-3 text-sm text-muted-foreground">
            {lastUpdated ? <span>Last updated: {lastUpdated}</span> : null}
            {page.version ? <span>Version {page.version}</span> : null}
          </div>
        ) : null}

        <div className="mt-8 grid gap-5 leading-7 text-muted-foreground">
          {page.body.map((block, index) => {
            const key = `${block.text}-${index}`;

            if (block.listItem) {
              return (
                <div key={key} className="flex gap-3">
                  <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" aria-hidden />
                  <p>{block.text}</p>
                </div>
              );
            }

            if (block.style === "h2") {
              return (
                <h2 key={key} className="pt-3 text-2xl font-semibold leading-tight text-foreground">
                  {block.text}
                </h2>
              );
            }

            if (block.style === "h3") {
              return (
                <h3 key={key} className="pt-2 text-xl font-semibold leading-tight text-foreground">
                  {block.text}
                </h3>
              );
            }

            return <p key={key}>{block.text}</p>;
          })}
        </div>
      </article>
    </main>
  );
}
