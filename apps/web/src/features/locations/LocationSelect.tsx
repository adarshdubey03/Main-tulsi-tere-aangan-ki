type Props = { places: string[]; value: string; change: (place: string) => void };

export function LocationSelect({ places, value, change }: Props) {
  return (
    <select aria-label="Campus area" value={value} onChange={(e) => change(e.target.value)}>
      <option value="">All locations</option>
      {places.map((place) => <option key={place}>{place}</option>)}
    </select>
  );
}
