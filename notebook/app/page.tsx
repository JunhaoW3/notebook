"use client";
import { useMemo, useState } from "react";
type EventItem = {
  title: string;
  time: string;
  tone: "mint" | "peach" | "lavender";
  category?: "Personal" | "Work" | "Birthdays";
};
const initialEvents: Record<string, EventItem[]> = {
  "2026-12-02": [{ title: "Design sync", time: "10:00 AM", tone: "mint" }],
  "2026-12-04": [{ title: "Dinner with Maya", time: "7:30 PM", tone: "peach" }],
  "2026-12-08": [
    { title: "Product review", time: "2:00 PM", tone: "lavender" },
  ],
  "2026-12-11": [
    { title: "Dentist appointment", time: "9:00 AM", tone: "peach" },
  ],
  "2026-12-15": [{ title: "Team offsite", time: "All day", tone: "mint" }],
  "2026-12-18": [
    { title: "Submit newsletter", time: "5:00 PM", tone: "lavender" },
  ],
  "2026-12-22": [{ title: "Holiday market", time: "6:00 PM", tone: "peach" }],
};
const months = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];
const key = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const timeOptions = Array.from({ length: 96 }, (_, index) => {
  const hour24 = Math.floor(index / 4);
  const minutes = (index % 4) * 15;
  const period = hour24 < 12 ? "AM" : "PM";
  const hour12 = hour24 % 12 || 12;
  return `${hour12}:${String(minutes).padStart(2, "0")} ${period}`;
});
export default function Home() {
  const [view, setView] = useState(new Date(2026, 11, 1));
  const [selected, setSelected] = useState("2026-12-02");
  const [events, setEvents] = useState(initialEvents);
  const [formDate, setFormDate] = useState<string | null>(null);
  const [detailDate, setDetailDate] = useState<string | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<{ dateKey: string; eventIndex: number } | null>(null);
  const [viewMode, setViewMode] = useState("Month");
  const [darkMode, setDarkMode] = useState(false);
  const [title, setTitle] = useState("");
  const [startTime, setStartTime] = useState("9:00 AM");
  const [endTime, setEndTime] = useState("10:00 AM");
  const [category, setCategory] = useState<"Personal" | "Work" | "Birthdays">("Personal");
  const y = view.getFullYear(),
    m = view.getMonth();
  const days = useMemo(() => {
    const start = new Date(y, m, 1).getDay(),
      count = new Date(y, m + 1, 0).getDate(),
      prev = new Date(y, m, 0).getDate();
    return Array.from({ length: 42 }, (_, i) => {
      const n = i - start + 1;
      if (n < 1) return { date: new Date(y, m - 1, prev + n), muted: true };
      if (n > count)
        return { date: new Date(y, m + 1, n - count), muted: true };
      return { date: new Date(y, m, n), muted: false };
    });
  }, [y, m]);
  const openDay = (date: Date) => {
    setSelected(key(date));
    setDeleteTarget(null);
  };
  const openForm = (date: Date) => {
    setSelected(key(date));
    setFormDate(key(date));
    setTitle("");
    setStartTime("9:00 AM");
    setEndTime("10:00 AM");
    setCategory("Personal");
  };
  const saveEvent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formDate || !title.trim()) return;
    setEvents((current) => ({
      ...current,
      [formDate]: [
        ...(current[formDate] ?? []),
        { title: title.trim(), time: `${startTime} – ${endTime}`, tone: category === "Personal" ? "mint" : category === "Work" ? "lavender" : "peach", category },
      ],
    }));
    setFormDate(null);
  };
  const deleteEvent = (dateKey: string, eventIndex: number) => {
    setEvents((current) => {
      const remaining = (current[dateKey] ?? []).filter((_, index) => index !== eventIndex);
      const next = { ...current };
      if (remaining.length) next[dateKey] = remaining;
      else delete next[dateKey];
      return next;
    });
    setDeleteTarget(null);
  };
  const selectedEvents = events[selected] ?? [];
  return (
    <main className={`calendar-app ${darkMode ? "dark-mode" : ""}`}>
      <aside className="sidebar">
        <div className="brand">
          <span className="brand-mark">✦</span>
          <span>Daylight</span>
        </div>
        <button className="new-event" onClick={() => openForm(view)}>
          <span>＋</span> New event
        </button>
        <nav className="nav-links">
          <a className="active" href="#calendar">
            ▦ <span>Calendar</span>
          </a>
          <a href="#today">
            ◷ <span>Today</span>
          </a>
          <a href="#tasks">
            ☑ <span>Tasks</span>
            <small>4</small>
          </a>
        </nav>
        <div className="side-section">
          <p>My calendars</p>
          <label>
            <i className="dot mint-dot" />
            Personal
          </label>
          <label>
            <i className="dot purple-dot" />
            Work
          </label>
          <label>
            <i className="dot orange-dot" />
            Birthdays
          </label>
        </div>
      </aside>
      <section className="calendar-shell" id="calendar">
        <header className="topbar">
          <div className="breadcrumb">
            Workspace <span>/</span> Calendar
          </div>
          <button className="theme-toggle" style={{ border: "1px solid #e8e4df", borderRadius: "50%", background: "transparent", color: "#6e5aaa", width: 30, height: 30, padding: 0 }} onClick={() => setDarkMode((current) => !current)} aria-label="Toggle dark mode">
            {darkMode ? "☀" : "☾"}
          </button>
        </header>
        <div className="content">
          <div className="calendar-heading">
            <div>
              <p className="eyebrow">YOUR SCHEDULE</p>
              <h1>
                {months[m]} <em>{y}</em>
              </h1>
            </div>
            <div className="calendar-controls">
              <button onClick={() => setView(new Date(2026, 11, 1))}>
                Today
              </button>
              <div className="arrows">
                <button onClick={() => setView(new Date(y, m - 1, 1))}>
                  ‹
                </button>
                <button onClick={() => setView(new Date(y, m + 1, 1))}>
                  ›
                </button>
              </div>
              <select className="view-button" value={viewMode} onChange={(e) => setViewMode(e.target.value)} aria-label="Calendar view">
                <option>Month</option>
                <option>Week</option>
                <option>Day</option>
              </select>
            </div>
          </div>
          <div className="calendar-card">
            <div className="weekdays">
              {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
                <span key={d}>{d}</span>
              ))}
            </div>
            <div className="month-grid">
              {days.map(({ date, muted }) => {
                const k = key(date);
                return (
                  <button
                    className={`day-cell ${muted ? "muted" : ""} ${k === selected ? "selected" : ""}`}
                    key={k}
                    onClick={() => openDay(date)}
                    style={{ position: "relative" }}
                  >
                    <span style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 4 }}>
                      <span className="day-number" style={k === key(new Date()) ? { border: "2px solid #6e5aaa", color: "black", fontWeight: 700 } : undefined}>{date.getDate()}</span>
                      {k === selected && (
                        <span
                          role="button"
                          tabIndex={0}
                          style={{ color: "#6e5aaa", fontSize: 11, fontWeight: 700, padding: "4px 5px", borderRadius: 5, background: "#f0ecfb", whiteSpace: "nowrap" }}
                          onClick={(event) => { event.stopPropagation(); setFormDate(k); setTitle(""); setStartTime("9:00 AM"); setEndTime("10:00 AM"); }}
                          onKeyDown={(event) => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); event.stopPropagation(); setFormDate(k); } }}
                        >＋ Event</span>
                      )}
                    </span>
                    {(events[k] ?? []).map((e) => (
                      <span
                        className={`event-chip ${e.tone}`}
                        key={`${e.title}-${e.time}`}
                        onClick={(event) => {
                          event.stopPropagation();
                          setSelected(k);
                          setDeleteTarget({ dateKey: k, eventIndex: (events[k] ?? []).indexOf(e) });
                        }}
                      >
                        <b>{e.title}</b>
                        <small>{e.time}</small>
                      </span>
                    ))}
                    {deleteTarget?.dateKey === k && <span role="button" tabIndex={0} style={{ position: "absolute", left: 8, top: 38, zIndex: 5, color: "#a45d5d", fontSize: 11, fontWeight: 700, padding: "7px 9px", borderRadius: 6, background: "#fff", border: "1px solid #f0d2d2", boxShadow: "0 5px 16px #332c3a22", whiteSpace: "nowrap" }} onClick={(event) => { event.stopPropagation(); deleteEvent(deleteTarget.dateKey, deleteTarget.eventIndex); }}>Delete event</span>}
                  </button>
                );
              })}
            </div>
          </div>
          <div className="below-grid">
            <div>
              <p className="eyebrow">UP NEXT</p>
              <div className="selected-date-heading" style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <h2>{new Date(`${selected}T12:00:00`).toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })}</h2>
                <button className="add-inline-button" style={{ border: "1px solid #e8e4df", borderRadius: 7, background: "white", color: "#6e5aaa", padding: "8px 11px", fontSize: 12 }} onClick={() => { setFormDate(selected); setTitle(""); setStartTime("9:00 AM"); setEndTime("10:00 AM"); }}>＋ Add event</button>
              </div>
              {selectedEvents.length ? (
                selectedEvents.map((e) => (
                  <div className="selected-event" key={`${e.title}-${e.time}`}>
                    <span className={`event-dot ${e.tone}`} />
                    <div>
                      <strong>{e.title}</strong>
                      <small>
                        {e.time} ·{" "}
                        {new Date(`${selected}T12:00:00`).toLocaleDateString(
                          "en-US",
                          { weekday: "long", month: "short", day: "numeric" },
                        )}
                      </small>
                    </div>
                  </div>
                ))
              ) : (
                <p className="empty-copy">
                  Nothing scheduled. Enjoy the breathing room.
                </p>
              )}
            </div>
            <div className="focus-card">
              <span>✧</span>
              <div>
                <strong>Keep your focus</strong>
                <p>
                  You have 3 open hours this week. Protect them for the work
                  that matters.
                </p>
              </div>
              <button>×</button>
            </div>
          </div>
        </div>
      </section>
      {detailDate && (
        <div className="modal-backdrop" onMouseDown={() => setDetailDate(null)}>
          <section className="event-modal day-detail" onMouseDown={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setDetailDate(null)}>×</button>
            <p className="eyebrow">DAY DETAILS</p>
            <h2>{new Date(`${detailDate}T12:00:00`).toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })}</h2>
            {(events[detailDate] ?? []).length ? (
              <div className="detail-events">{events[detailDate].map((event, index) => <div className="detail-event" key={`${event.title}-${event.time}`}><span className={`event-dot ${event.tone}`} /><div><strong>{event.title}</strong><small>{event.time}</small></div><button className="delete-event-button" onClick={() => deleteEvent(detailDate, index)}>Delete</button></div>)}</div>
            ) : <div className="empty-day"><span>○</span><strong>No events scheduled</strong><p>This day is wide open.</p></div>}
            <button className="save-button" onClick={() => { setDetailDate(null); setFormDate(detailDate); setTitle(""); setStartTime("9:00 AM"); setEndTime("10:00 AM"); }}>＋ Add event</button>
          </section>
        </div>
      )}
      {formDate && (
        <div className="modal-backdrop" onMouseDown={() => setFormDate(null)}>
          <form
            className="event-modal"
            onSubmit={saveEvent}
            onMouseDown={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="modal-close"
              onClick={() => setFormDate(null)}
            >
              ×
            </button>
            <p className="eyebrow">NEW EVENT</p>
            <h2>
              Add to{" "}
              {new Date(`${formDate}T12:00:00`).toLocaleDateString("en-US", {
                weekday: "long",
                month: "long",
                day: "numeric",
              })}
            </h2>
            <label>
              Event name
              <input
                autoFocus
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="What are you planning?"
                required
              />
            </label>
            <label>
              Time
              <div className="time-fields">
                <select
                  value={startTime}
                  onChange={(e) => setStartTime(e.target.value)}
                  aria-label="Start time"
                >
                  {timeOptions.map((option) => <option key={`start-${option}`}>{option}</option>)}
                </select>
                <span>to</span>
                <select
                  value={endTime}
                  onChange={(e) => setEndTime(e.target.value)}
                  aria-label="End time"
                >
                  {timeOptions.map((option) => <option key={`end-${option}`}>{option}</option>)}
                </select>
              </div>
            </label>
            <div className="modal-actions">
              <select className="category-button" style={{ marginRight: "auto" }} value={category} onChange={(e) => setCategory(e.target.value as "Personal" | "Work" | "Birthdays")} aria-label="Event category">
                <option>Personal</option>
                <option>Work</option>
                <option>Birthdays</option>
              </select>
              <button className="save-button" type="submit">
                Save event
              </button>
            </div>
          </form>
        </div>
      )}
    </main>
  );
}
