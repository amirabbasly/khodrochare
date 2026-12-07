import { searchOpportunityGuides } from "@/content/search-opportunity-guides";
import { LinkGrid, Section } from "./landing-ui";

export function SearchOpportunitySections({ path }: { path: string }) {
  const guide = searchOpportunityGuides[path]; if (!guide) return null;
  return <Section title={guide.heading} id="service-decision"><div data-testid="search-opportunity-guide"><p>{guide.body}</p><div className="mt-5 overflow-x-auto"><table className="w-full min-w-[480px] text-right text-sm leading-7"><caption className="p-3 text-right font-bold">اطلاعاتی که انتخاب خدمت را روشن می‌کنند</caption><thead><tr>{["وضعیت", "اطلاعات لازم", "موضوع هماهنگی"].map(label => <th key={label} scope="col" className="border-b p-3">{label}</th>)}</tr></thead><tbody>{guide.rows.map(row => <tr key={row[0]} className="border-b border-slate-200"><th scope="row" className="p-3">{row[0]}</th><td className="p-3">{row[1]}</td><td className="p-3">{row[2]}</td></tr>)}</tbody></table></div><div className="mt-5"><LinkGrid links={guide.links} /></div></div></Section>;
}
