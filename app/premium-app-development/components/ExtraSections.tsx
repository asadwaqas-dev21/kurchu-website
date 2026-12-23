import type { ExtraSection } from "@/app/lib/extra-sections";
import { SectionHead, rv } from "./ui";

const delay = (i: number, per: number) => (i % per ? `${((i % per) * 0.05).toFixed(2)}s` : undefined);

/** "Which first step does your idea need?" → the last word in the italic accent. */
function accent(text: string) {
  const words = text.split(" ");
  return (
    <>
      {words.slice(0, -1).join(" ")} <em>{words.at(-1)}</em>
    </>
  );
}

/** Page-specific card grids and comparison tables (see lib/extra-sections.ts). */
export function ExtraSections({ sections }: { sections?: ExtraSection[] }) {
  return sections?.map((extra) => (
    <section
      key={extra.id}
      className={`section ${extra.table ? "mkt-tbl" : "mkt"}`}
      id={extra.id}
      aria-labelledby={`${extra.id}-title`}
      style={{ paddingTop: 0 }}
    >
      <div className="wrap">
        <SectionHead eyebrow={extra.eyebrow} titleId={`${extra.id}-title`} title={accent(extra.title)} lede={extra.lede} />
        {extra.cards && (
          <ul className="mkt-grid n3">
            {extra.cards.map((card, i) => (
              <li key={card.title} {...rv(delay(i, 3))}>
                <div className="mkt-card">
                  <h3>{card.title}</h3>
                  <p>{card.body}</p>
                </div>
              </li>
            ))}
          </ul>
        )}
        {extra.table && (
          <div className="tbl-wrap" {...rv()}>
            <table className="tbl">
              <caption className="sr-only">{extra.table.caption}</caption>
              <thead>
                <tr>
                  {extra.table.headers.map((header) => (
                    <th key={header} scope="col">
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {extra.table.rows.map((row) => (
                  <tr key={row[0]}>
                    {row.map((cell, c) =>
                      c === 0 ? (
                        <th key={c} scope="row">
                          {cell}
                        </th>
                      ) : (
                        <td key={c}>{cell}</td>
                      ),
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  ));
}
