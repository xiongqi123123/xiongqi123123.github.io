import { pen } from './Bear';

/* Signs and small drawings, by the same pen as the bear. */

const marks = {
  page: 'M5.6 3.4C8.6 3.1 11.4 3.1 14.2 3.3C15.9 4.9 17.3 6.5 18.6 8.3C18.9 12.4 18.8 16.6 18.5 20.6C14.2 21 9.9 21 5.7 20.6C5.2 14.9 5.2 9.1 5.6 3.4ZM14 3.6C13.8 5.3 13.9 6.9 14.1 8.5C15.6 8.7 17 8.6 18.4 8.5M8.6 12.6C10.9 12.4 13.1 12.4 15.4 12.6M8.6 16.2C10.4 16 12 16 13.6 16.2',
  code: 'M8.6 7.2C6.6 8.8 4.8 10.4 3.2 12.1C4.8 13.8 6.6 15.4 8.4 16.9M15.4 7.2C17.4 8.8 19.2 10.4 20.8 12.1C19.2 13.8 17.4 15.4 15.6 16.9M13.4 5.4C12.6 9.8 11.6 14.2 10.5 18.6',
  link: 'M10.2 13.8C8.6 12 8.9 10 10.4 8.5L13.6 5.4C15.2 3.9 17.4 4 18.8 5.4C20.2 6.9 20.1 9 18.7 10.5L16.6 12.6M13.8 10.2C15.4 12 15.1 14 13.6 15.5L10.4 18.6C8.8 20.1 6.6 20 5.2 18.6C3.8 17.1 3.9 15 5.3 13.5L7.4 11.4',
  search: 'M14 3.6C17.9 3.6 20.6 6.4 20.5 10.1C20.5 13.9 17.7 16.6 13.9 16.6C10.1 16.6 7.4 13.8 7.4 10C7.5 6.3 10.2 3.6 14 3.6ZM9.2 14.9C7.2 16.8 5.2 18.7 3.3 20.7',
  caret: 'M5.4 9.2C7.6 11.2 9.8 13.2 12.1 15.2C14.3 13.1 16.5 11.1 18.6 9',
};

export type MarkName = keyof typeof marks;

export function Mark({ name, className }: { name: MarkName; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" strokeWidth="1.9" className={className} {...pen}>
      <path d={marks[name]} />
    </svg>
  );
}

/* Real logos and one real pagoda, redrawn by hand. They stand on the bottom of their box. */
const drawings = {
  // A mortarboard
  school: (
    <>
      <path d="M12.4 23C12 27.6 12 31.4 12.4 35.6C19.4 40.4 28.8 40.4 35.8 35.4C36.2 31.2 36.2 27.4 35.8 22.8" fill="var(--background)"/>
      <path d="M3.4 18.4C10.2 14.6 17.2 11.4 24.2 8.4C31.2 11.2 38 14.4 44.8 18C38 22 31.2 25.4 24 28.6C17 25.6 10 22.4 3.4 18.4Z" fill="var(--sage-soft)"/>
      <path d="M24.2 18.2C30.4 18.8 36 20 41.2 22.2C41.6 26 41.5 29.4 41 33M41 33C39.6 35 39.4 37 39.4 39M41 33C42.4 35 42.8 36.8 42.8 38.8"/>
    </>
  ),
  // D-Robotics' logo
  drobotics: (
    <>
      <path d="M11.2 2.4C17 2.1 22.8 2.2 28.4 2.3C39.4 2.6 47.2 11.8 47 23C47 34.4 39 43.4 28.2 43.7C22.6 43.9 16.8 43.8 11.3 43.6C11 40 11 36.4 11.2 32.8C17 32.6 22.8 32.9 28.4 32.6C33.6 32.4 37.2 28.2 37.2 23C37.2 17.6 33.6 13.5 28.4 13.4C22.8 13.2 17 13.4 11.2 13.2C11 9.6 11 6 11.2 2.4Z" fill="currentColor"/>
      <path d="M11.4 13.4C16.8 13.4 20.6 17.6 20.4 23C20.4 28.6 16.6 32.6 11.2 32.6C5.8 32.6 1.8 28.4 2 22.8C2 17.4 6 13.4 11.4 13.4Z" fill="var(--clay-soft)"/>
    </>
  ),
  // A letter, sealed by the bear
  mail: (
    <>
      <path d="M3.2 14.6C16 13.6 32 13.6 44.6 14.4C45.4 24.6 45.4 35.6 44.4 46C31 47 16.6 47 3.6 46.2C2.6 35.8 2.6 25 3.2 14.6Z" fill="var(--background)"/>
      <path d="M4 15.4C10.4 21.8 17 27 24 31C31 27 37.8 21.6 44 15.2"/>
      <path d="M19.6 27.4C17.6 26 18.4 23 20.6 23.2C21.6 23.2 22.2 24 22.4 24.8C23.6 24.6 24.8 24.6 25.8 24.8C26 23.8 26.8 23.2 27.8 23.2C30 23.2 30.6 26 28.8 27.4C31.4 31.4 29.4 36.4 24.2 36.4C18.8 36.4 17 31.4 19.6 27.4Z" fill="var(--clay-soft)" strokeWidth="1.8"/>
    </>
  ),
  // Google Scholar's logo
  scholar: (
    <>
      <path d="M24.2 21.6C31.4 21.6 36.8 27 36.6 34C36.6 41.2 31.2 46.4 24 46.4C16.8 46.4 11.4 41 11.4 33.8C11.6 26.8 17 21.6 24.2 21.6Z" fill="var(--background)"/>
      <path d="M23.8 2.4C31.2 7.8 38.6 13.4 45.6 19.2C42.6 22 39.4 24.6 36.2 27C33.6 22.4 29.2 19.8 24 19.8C18.8 19.8 14.4 22.6 11.8 27.2C8.6 24.8 5.4 22.2 2.4 19.4C9.2 13.4 16.4 7.8 23.8 2.4Z" fill="var(--sky-soft)"/>
    </>
  ),
  // GitHub's cat
  github: (
    <>
      <path d="M24 2.2C36.4 2 46 11.6 45.8 24C45.8 36.4 36.2 46 24 46C11.6 46 2 36.4 2.2 24C2.2 11.8 11.8 2.4 24 2.2Z" fill="currentColor"/>
      <path d="M18 47.4C18 45.4 18 43.6 18 42.1C11.4 43.4 10 38.9 10 38.9C8.8 36.2 7.3 35.4 7.3 35.4C5.2 34 7.4 34 7.4 34C9.8 34.1 11.1 36.4 11.1 36.4C13.2 40 16.7 39 18.1 38.4C18.3 36.8 18.9 35.8 19.6 35.2C14.3 34.6 8.7 32.5 8.7 23.3C8.7 20.7 9.6 18.6 11.2 16.9C10.9 16.3 10.1 13.9 11.4 10.5C11.4 10.5 13.4 9.9 18 13C19.9 12.5 21.9 12.2 24 12.2C26 12.2 28.1 12.5 30 13C34.6 9.9 36.5 10.5 36.5 10.5C37.8 13.9 37 16.3 36.8 16.9C38.3 18.6 39.2 20.7 39.2 23.3C39.2 32.6 33.6 34.6 28.3 35.2C29.1 35.9 29.9 37.4 29.9 39.6C29.9 42.8 29.9 45.4 29.9 47.4Z" fill="var(--background)" stroke="none"/>
      <ellipse cx="17.6" cy="24.6" rx="2.1" ry="3" fill="currentColor" stroke="none"/>
      <ellipse cx="30.4" cy="24.6" rx="2.1" ry="3" fill="currentColor" stroke="none"/>
    </>
  ),
  // ORCID's iD
  orcid: (
    <>
      <path d="M24 2.6C36.2 2.6 45.6 12 45.4 24.2C45.4 36.8 36 46 23.8 46C11.6 46 2.4 36.6 2.6 24.4C2.6 12 12 2.6 24 2.6Z" fill="var(--sage-soft)"/>
      <circle cx="14.6" cy="13.4" r="2" fill="currentColor" stroke="none"/>
      <path d="M14.7 19C14.5 24.8 14.6 30.4 14.7 35.8M21.4 18.6C21.2 24.4 21.2 30.2 21.4 35.8C23.8 36.2 26.4 36 28.4 35.6C33.2 34.6 36.2 31.6 36.2 27.2C36.2 22.6 33 19.4 28.2 18.7C26 18.4 23.6 18.4 21.4 18.6Z" strokeWidth="2.6"/>
    </>
  ),
  // The Giant Wild Goose Pagoda (大雁塔), Xi'an
  pagoda: (
    <>
      <path d="M19.2 10.8C18.4 21.4 16.2 32 14 42.6C20.6 42.2 27.6 42.2 34.2 42.6C31.8 32 29.6 21.4 29 10.8C25.8 10.4 22.4 10.4 19.2 10.8Z" fill="var(--clay-soft)"/>
      <path d="M24 1.6C24.1 3.4 24.1 5 24 6.4M17.6 11C20.2 10 22.4 8.6 24 6.4C25.8 8.6 28 10 30.6 10.8M16.4 17C21.4 16.2 27 16.2 32 16.8M15.4 23.2C21 22.4 27.4 22.4 33 23M14 29.4C20.4 28.6 28 28.6 34.4 29.2M12.6 35.8C19.8 35 28.6 35 35.8 35.6"/>
      <path d="M8.6 46.6C8.8 45.2 8.8 44 9 42.8C18.8 42.2 29.6 42.2 39.2 42.6C39.4 44 39.4 45.2 39.4 46.6" fill="var(--background)"/>
    </>
  ),
};

export type DrawingName = keyof typeof drawings;

/** `name` may come from content/config.toml; one that is not drawn here leaves its place empty. */
export function Drawing({ name, className }: { name: string; className?: string }) {
  return (
    <svg viewBox="0 0 48 48" strokeWidth="2.2" className={className} {...pen}>
      {drawings[name as DrawingName]}
    </svg>
  );
}

/** A magnifying glass: rim and handle, a crayon stroke between two ink lines. Set `--ink` around it. */
export function Glass() {
  return (
    <svg viewBox="0 0 100 100" className="relative block w-full overflow-visible" {...pen}>
      {[
        ['var(--ink)', 15, 9],
        ['var(--clay-soft)', 10, 4.6],
      ].map(([stroke, handle, rim]) => (
        <g key={stroke} stroke={stroke as string}>
          <path d="M12 88L-14 113" strokeWidth={handle} />
          <path d="M50 .4C78 0 99.8 22 99.6 50C99.8 78 78 99.8 50 99.6C22 100 0 78 .4 50C0 22 22 .2 50 .4Z" strokeWidth={rim} />
        </g>
      ))}
    </svg>
  );
}
