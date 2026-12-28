export const samples = [
  { kind: "Lost", title: "Black boAt earphone case", place: "Library", subject: "earbuds", detail: "A wireless earphone case left near the reading room." },
  { kind: "Found", title: "Bluetooth earbuds box", place: "Library", subject: "earbuds", detail: "A black charging case found outside the entrance." },
  { kind: "Found", title: "Blue water bottle", place: "Canteen", subject: "bottle", detail: "A steel bottle with a blue sleeve left on a bench." },
  { kind: "Lost", title: "Brown notebook", place: "Hostels", subject: "book", detail: "A pocket notebook with an elastic band and lined pages." },
  { kind: "Found", title: "Green notebook", place: "Canteen", subject: "book", detail: "A small green journal found near the counter." },
  { kind: "Lost", title: "Silver flask", place: "Hostels", subject: "bottle", detail: "A tall metal bottle with a twist cap." },
] as const;

export function filterReports(query: string, kind: string, place: string) {
  const terms = query.trim().toLowerCase().split(/\s+/);
  return samples.filter((item) => {
    const text = [item.title, item.detail, item.place].join(" ").toLowerCase();
    return (!kind || item.kind === kind) && (!place || item.place === place) &&
      terms.every((term) => text.includes(term));
  });
}
