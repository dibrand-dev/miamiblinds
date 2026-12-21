import Link from "next/link";
import { Icon } from "@/components/Icon";
import { createClient } from "@/lib/supabase/server";
import type { IconName } from "@/components/icon-paths";
import { hrefFor } from "./nav";

async function count(table: string, filter?: [string, string | boolean]) {
  const supabase = await createClient();
  let q = supabase.from(table).select("id", { count: "exact", head: true });
  if (filter) q = q.eq(filter[0], filter[1]);
  const { count: c, error } = await q;
  return error ? null : (c ?? 0);
}

export default async function Dashboard() {
  const [newInq, prjAll, prjOn, tstAll, tstOn] = await Promise.all([
    count("leads", ["status", "New"]),
    count("projects"),
    count("projects", ["published", true]),
    count("testimonials"),
    count("testimonials", ["published", true]),
  ]);
  const failed = [newInq, prjAll, tstAll].some((v) => v === null);
  const empty = !failed && prjAll === 0 && tstAll === 0;
  const n = newInq ?? 0;

  const cards: { label: string; value: string; sub: string }[] = [
    { label: "New inquiries", value: String(newInq ?? "–"), sub: n === 0 ? "Nothing new since your last visit" : "waiting for a reply" },
    { label: "Projects", value: String(prjAll ?? "–"), sub: prjAll ? `total · ${prjOn} visible` : "None yet" },
    { label: "Testimonials", value: String(tstAll ?? "–"), sub: tstAll ? `total · ${tstOn} visible${tstAll! > tstOn! ? `, ${tstAll! - tstOn!} hidden` : ""}` : "None yet" },
  ];
  const quick: { label: string; icon: IconName; key: string }[] = [
    { label: "Add a project", icon: "pencil-ruler", key: "projects" },
    { label: "Add a testimonial", icon: "star", key: "testimonials" },
  ];

  return (
    <div className="pg">
      <h1 className="ad-h1">Dashboard</h1>
      <p className="pg-sub">{empty ? "Welcome. Your website is ready for its first content." : "Welcome back. Here is a quick look at your website content."}</p>
      {empty && (
        <section className="banner" aria-label="Get started">
          <div><h2>Your website has no content yet</h2><div className="sec">Add a project and a testimonial to fill out the site.</div></div>
          <Link className="btn btn-primary" href={hrefFor("projects")}>Add a project</Link>
        </section>
      )}
      {failed && <div className="err-banner" role="alert"><span>We couldn&apos;t load the summary. Check your connection and try again.</span></div>}
      <section aria-label="Summary">
        <h2 className="vh">Summary</h2>
        <div className="cards">
          {cards.map((c) => (
            <article className="card" key={c.label}>
              <div className="card-l">{c.label}</div>
              <div className="card-n">{c.value}</div>
              <div className="card-s">{failed ? "Unavailable" : c.sub}</div>
            </article>
          ))}
        </div>
      </section>
      <div className="two">
        <section aria-labelledby="qa-h">
          <h2 className="cap" id="qa-h">Quick actions</h2>
          <ul className="il">
            {quick.map((q) => (
              <li key={q.key}>
                <Link className="row-btn" href={hrefFor(q.key)}>
                  <span className="ico-sq"><Icon name={q.icon} size={18} /></span>
                  <span className="grow row-t">{q.label}</span>
                  <span className="chev"><Icon name="chevron-right" size={18} /></span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
        <section aria-labelledby="na-h">
          <h2 className="cap" id="na-h">Needs attention</h2>
          {n > 0 ? (
            <ul className="il">
              <li>
                <Link className="row-btn" href={hrefFor("inquiries")}>
                  <span className="dot dot-blue" />
                  <span className="grow"><span className="row-t">{n} {n === 1 ? "new inquiry is" : "new inquiries are"} waiting</span><span className="row-s">Received since your last visit.</span></span>
                  <span className="row-act">Open</span>
                  <span className="chev"><Icon name="chevron-right" size={18} /></span>
                </Link>
              </li>
            </ul>
          ) : (
            <div className="il empty-s">
              <span className="empty-ic empty-ic-g"><Icon name="circle-check" size={26} /></span>
              <div className="row-t">Nothing needs attention</div>
              <div className="sec">Items that need a look will show up here.</div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
