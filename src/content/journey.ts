export interface Station {
  place: string;
  what: string;
  dates: string;
}

// Both lists run from old to new, so together they read as one timeline.
export const education: Station[] = [
  { place: 'KPI', what: 'Software engineering', dates: 'Sep 2020 - Jun 2024' },
  { place: 'kood/Jõhvi', what: 'Software development', dates: 'Nov 2022 - Nov 2024' },
  { place: 'Google UX design course', what: 'UX design', dates: 'Oct 2023 - Jan 2024' },
];

export const jobs: Station[] = [
  { place: '//kood', what: 'Product designer', dates: 'May 2024 - Jul 2026' },
  { place: 'Omniva', what: 'Software engineer', dates: 'Oct 2026 - now' },
];
