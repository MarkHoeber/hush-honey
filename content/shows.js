// SHOWS: the list of dates.
//
// To add one, copy a { ... }, line, change it, and save. Any order works: the page sorts them,
// and a show disappears by itself the day after it happens.
// date:   year-month-day, such as "2027-01-23". The page works out the weekday.
// link:   tickets or the venue's page. Leave it as "" for no Details button.
// sample: these three are made up. Delete them when you add real shows.

const SHOWS = [
  { date: "2027-01-23", time: "8:00 PM", venue: "Venue name",    town: "Town, State", link: "https://example.com", sample: true },
  { date: "2027-02-12", time: "9:00 PM", venue: "Venue name",    town: "Town, State", link: "https://example.com", sample: true },
  { date: "2027-03-06", time: "3:30 PM", venue: "Festival name", town: "Town, State", link: "https://example.com", sample: true },
];
