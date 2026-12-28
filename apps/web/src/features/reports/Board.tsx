"use client";

import { useState } from "react";
import { ItemIcon } from "@/components/ui/ItemIcon";
import { LocationSelect } from "@/features/locations/LocationSelect";
import { filterReports, samples } from "./sample";
import styles from "./reports.module.css";

const places = [...new Set(samples.map((item) => item.place))];

export function Board() {
  const [query, setQuery] = useState("");
  const [kind, setKind] = useState("");
  const [place, setPlace] = useState("");
  const results = filterReports(query, kind, place);
  return (
    <section id="board" aria-label="Sample reports">
      <div className={styles.controls}>
        <input type="search" aria-label="Search items" value={query} placeholder="Search for an item…" onChange={(e) => setQuery(e.target.value)} />
        <LocationSelect places={places} value={place} change={setPlace} />
        <div className={styles.switcher} role="group" aria-label="Report type">
          {["", "Lost", "Found"].map((value) => (
            <button key={value} aria-pressed={kind === value} onClick={() => setKind(value)}>{value || "All"}</button>
          ))}
        </div>
      </div>
      <div className={styles.heading}>
        <h2>Campus notices</h2>
        <span role="status">{results.length} {results.length === 1 ? "item" : "items"}</span>
      </div>
      <div className={styles.grid}>
        {results.map((item) => (
          <article key={item.title} className={styles.card}>
            <div className={styles.row}>
              <span className={styles.icon}><ItemIcon subject={item.subject} /></span>
              <strong data-kind={item.kind}>{item.kind}</strong>
            </div>
            <h3>{item.title}</h3>
            <p>{item.detail}</p>
            <span className={styles.place}>{item.place}</span>
          </article>
        ))}
      </div>
      {!results.length && <div className={styles.empty}>
        <p>No sample notices match your filters.</p>
        <button onClick={() => { setPlace(""); setKind(""); setQuery(""); }}>Clear filters</button>
      </div>}
    </section>
  );
}
