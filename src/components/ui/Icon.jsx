const paths = {
  arrow: "M4 12h15m-6-6 6 6-6 6",
  up: "M6 18 18 6M8 6h10v10",
  check: "m5 12 4 4L19 6",
  pin: "M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z M15 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z",
  websites: "M3 5h18v14H3zM3 9h18m-13 4-2 2 2 2m8-4 2 2-2 2",
  commerce: "M4 9h16l1 12H3L4 9Zm4 0V7a4 4 0 0 1 8 0v2",
  software: "m12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5m-18 4 9 5 9-5",
  pos: "m3 7 9-4 9 4v10l-9 4-9-4V7Zm0 0 9 4 9-4m-9 4v10M7 5l10 4",
  automation: "m13 2-9 12h7l-1 8 10-12h-7l1-8Z",
  dashboards: "M4 4v16h16M9 15v-4m5 4V7m5 8v-6",
  chat: "M20 11.5a8 8 0 0 1-12 7l-4.5 1 1.2-4A8 8 0 1 1 20 11.5Z M9 11h.01m3 0h.01m3 0h.01",
  mail: "M3 5h18v14H3zM3 6l9 7 9-7",
  target: "M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-5 0a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z",
  menu: "M4 6h16M4 12h16M4 18h16",
  close: "m6 6 12 12M18 6 6 18",
  calendar: "M3 6h18v15H3zM7 3v6m10-6v6M3 11h18",
  lock: "M5 11h14v10H5zM8 11V7a4 4 0 0 1 8 0v4",
};

export default function Icon({ name, size = 20 }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">
      <path d={paths[name]} />
    </svg>
  );
}
