import type { LocalEvent, TournamentType } from "@/lib/events";

type EventListProps = {
  events: LocalEvent[];
  columns?: boolean;
};

const PILL_CLASS: Record<TournamentType, string> = {
  "League Challenge":
    "bg-norcal-blue text-white",
  "League Cup":
    "bg-norcal-orange text-white",
};

const BADGE_LABEL: Record<TournamentType, string> = {
  "League Challenge": "Challenge",
  "League Cup": "Cup",
};

export function EventList({ events, columns = false }: EventListProps) {
  return (
    <ul
      className={
        columns
          ? "mx-auto grid w-full max-w-[60.75rem] grid-cols-2 gap-3"
          : "mx-auto w-full max-w-[30rem] space-y-3"
      }
    >
      {events.map((event) => (
        <li
          key={event.id}
          className="rounded-lg border-[1px] border-black bg-white/70 px-4 py-3 backdrop-blur-sm"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <p className="font-mono text-sm font-medium text-zinc-800">
              {event.time ? `${event.date} · ${event.time}` : event.date}
            </p>
            {event.tournamentType ? (
              <span
                className={`rounded-full px-2.5 py-0.5 text-xs font-semibold uppercase tracking-wide ${PILL_CLASS[event.tournamentType]}`}
              >
                {BADGE_LABEL[event.tournamentType]}
              </span>
            ) : null}
          </div>
          <p className="mt-1 text-lg font-semibold text-zinc-900">
            {event.store} @ {event.city}
          </p>
        </li>
      ))}
    </ul>
  );
}
