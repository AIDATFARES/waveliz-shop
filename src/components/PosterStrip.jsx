import Image from 'next/image';

const posters = [
  ['01', "The Devil's Mouth"],
  ['02', 'In the Grey'],
  ['03', 'Renfield'],
  ['04', 'The Covenant'],
  ['05', 'Love Again'],
  ['06', 'Luther: The Fallen Sun'],
  ['07', 'John Wick: Chapter 4'],
  ['08', 'The Night Agent'],
  ['09', 'Fast X'],
  ['10', 'Spider-Man: Across the Spider-Verse'],
  ['11', 'Avatar: The Way of Water'],
  ['12', 'Extraction 2'],
  ['13', 'Creed III'],
  ['14', 'The Gentleman Thief'],
  ['15', 'Brink of War'],
  ['16', 'Anna Pigeon'],
  ['17', 'Lanterns'],
  ['18', 'Demon Slayer: Infinity Castle'],
  ['19', 'From'],
  ['20', 'House of the Dragon'],
  ['21', 'Reacher'],
];

function Row({ items, reverse }) {
  const loop = [...items, ...items];
  return (
    <div className={`posters__row${reverse ? ' posters__row--rev' : ''}`}>
      <ul className="posters__track">
        {loop.map(([n, title], i) => (
          <li key={`${n}-${i}`} className="posters__item" aria-hidden={i >= items.length ? 'true' : undefined}>
            <Image src={`/images/posters/wv-poster-${n}.webp`} alt={`Poster of ${title}`} width={320} height={480} sizes="160px" unoptimized />
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Two rows of small movie and series posters that drift sideways (pause on hover, still under reduced motion). */
export default function PosterStrip() {
  const a = posters.slice(0, 11);
  const b = posters.slice(11).concat(posters.slice(0, 1));
  return (
    <div className="posters" role="region" aria-label="A few of the movie and series covers in the library">
      <Row items={a} />
      <Row items={b} reverse />
    </div>
  );
}
