import React, { useState } from "react";
import "../styles/App.css";


const IDS = {
  heading: "heading",
  monthSelect: "month-select",
  year: "year",
  yearInput: "year-input",
  table: "calendar-table",
  prevMonth: "prev-month",
  nextMonth: "next-month",
  prevYear: "prev-year",
  nextYear: "next-year",
};

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];
const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

const buildWeeks = (month, year) => {
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const cells = [
    ...Array(firstDay).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];
  while (cells.length % 7 !== 0) cells.push(null);

  const weeks = [];
  for (let i = 0; i < cells.length; i += 7) weeks.push(cells.slice(i, i + 7));
  return weeks;
};

const App = () => {
  const today = new Date();
  const [month, setMonth] = useState(today.getMonth());
  const [year, setYear] = useState(today.getFullYear());
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState("");

  const changeMonth = (delta) => {
    let m = month + delta;
    let y = year;
    if (m < 0) { m = 11; y -= 1; }
    if (m > 11) { m = 0; y += 1; }
    setMonth(m);
    setYear(y);
  };

  const startEdit = () => {
    setDraft(String(year));
    setEditing(true);
  };

  const commitYear = () => {
    const n = parseInt(draft, 10);
    if (!Number.isNaN(n) && n >= 1000 && n <= 9999) setYear(n);
    setEditing(false);
  };

  const onYearKey = (e) => {
    if (e.key === "Enter") commitYear();
    if (e.key === "Escape") setEditing(false);
  };

  const weeks = buildWeeks(month, year);

  return (
    <div id="main">
      <h1 id={IDS.heading}>Calendar</h1>

      <select
        id={IDS.monthSelect}
        value={month}
        onChange={(e) => setMonth(Number(e.target.value))}
        aria-label="Select month"
      >
        {MONTHS.map((name, i) => (
          <option key={name} value={i}>{name}</option>
        ))}
      </select>

      {editing ? (
        <input
          id={IDS.yearInput}
          type="number"
          value={draft}
          autoFocus
          onChange={(e) => setDraft(e.target.value)}
          onBlur={commitYear}
          onKeyDown={onYearKey}
          aria-label="Edit year"
        />
      ) : (
        <span id={IDS.year} onDoubleClick={startEdit} title="Double-click to edit">
          {year}
        </span>
      )}

      <table id={IDS.table}>
        <thead>
          <tr>{WEEKDAYS.map((d) => <th key={d}>{d}</th>)}</tr>
        </thead>
        <tbody>
          {weeks.map((week, r) => (
            <tr key={r}>
              {week.map((day, c) => <td key={c}>{day}</td>)}
            </tr>
          ))}
        </tbody>
      </table>

      <div>
        <button id={IDS.prevYear} onClick={() => setYear(year - 1)}>Prev Year</button>
        <button id={IDS.prevMonth} onClick={() => changeMonth(-1)}>Prev Month</button>
        <button id={IDS.nextMonth} onClick={() => changeMonth(1)}>Next Month</button>
        <button id={IDS.nextYear} onClick={() => setYear(year + 1)}>Next Year</button>
      </div>
    </div>
  );
};

export default App;