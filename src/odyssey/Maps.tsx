"use client";
import { useState, type ReactNode } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Search,
  X,
  BookOpen,
  List,
  ChevronRight,
} from "lucide-react";
import { GlassModal } from "@/components/glass/Glass";
import { milestones, sessions } from "./content";

const historyPath = [
  [5, 56],
  [21, 26],
  [34, 66],
  [51, 46],
  [68, 18],
  [79, 61],
  [95, 39],
];
const clusters = [
  [15, 24],
  [46, 10],
  [81, 18],
  [11, 54],
  [46, 45],
  [85, 54],
  [18, 84],
  [49, 74],
  [78, 88],
];
function StarMap({
  points,
  labels,
  selected,
  select,
}: {
  points: number[][];
  labels: string[];
  selected: number;
  select: (i: number) => void;
}) {
  const [x, y] = points[selected] || [50, 50];
  return (
    <div
      className="star-map"
      style={{
        transformOrigin: x + "% " + y + "%",
        transform: selected >= 0 ? "scale(1.045)" : "none",
      }}
    >
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <polyline
          points={points.join(" ")}
          fill="none"
          stroke="#a9d1ff57"
          vectorEffect="non-scaling-stroke"
        />
        {points === clusters && (
          <path
            d="M15 24 11 54 46 45 46 10 81 18 85 54 49 74 46 45 18 84"
            fill="none"
            stroke="#a9d1ff55"
            vectorEffect="non-scaling-stroke"
          />
        )}
      </svg>
      {labels.map((name, i) => (
        <button
          key={name}
          style={{ left: points[i][0] + "%", top: points[i][1] + "%" }}
          onClick={() => select(i)}
          aria-pressed={i === selected}
        >
          <i />
          {name}
        </button>
      ))}
    </div>
  );
}
function Close({ close }: { close: () => void }) {
  return (
    <button className="glass round" aria-label="Close" onClick={close}>
      <X />
    </button>
  );
}
export function History() {
  const [index, set] = useState(0),
    [open, show] = useState(false);
  const [year, title, copy] = milestones[index];
  return (
    <section id="timeline" className="chapter">
      <div className="row">
        <div>
          <div className="label">03 &nbsp; / &nbsp; Our history</div>
          <h2>Echoes of light.</h2>
        </div>
        <button className="glass cta" onClick={() => show(true)}>
          <BookOpen />
          Read full history
        </button>
      </div>
      <StarMap
        points={historyPath}
        labels={milestones.map((m) => m[0])}
        selected={index}
        select={set}
      />
      <div className="memory">
        <strong>{year}</strong>
        <article aria-live="polite" key={year}>
          <h3>{title}</h3>
          <p>{copy}</p>
        </article>
        <div className="row">
          <button
            aria-label="Previous milestone"
            className="round glass"
            onClick={() => set((index + 6) % 7)}
          >
            <ArrowLeft />
          </button>
          <button
            aria-label="Next milestone"
            className="round glass"
            onClick={() => set((index + 1) % 7)}
          >
            <ArrowRight />
          </button>
        </div>
      </div>
      <GlassModal
        open={open}
        onClose={() => show(false)}
        ariaLabel="Our history"
        className="modal glass"
      >
        <div className="row">
          <h2>Our history</h2>
          <Close close={() => show(false)} />
        </div>
        {milestones.map(([date, name, description]) => (
          <article key={date}>
            <div className="label">{date}</div>
            <h3>{name}</h3>
            <p>{description}</p>
          </article>
        ))}
      </GlassModal>
    </section>
  );
}
function initials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("");
}
export function Team() {
  const [session, change] = useState(0),
    [selected, setSelected] = useState(-1),
    [query, search] = useState(""),
    [department, filter] = useState(""),
    [person, show] = useState(""),
    [directory, open] = useState(false);
  const { leaders, advisors, departments, label } = sessions[session];
  const names = departments.map((d) => d.name);
  const groups = [
    {
      unit: "Club leadership",
      role: "Overall Coordinators cum Club Heads",
      people: leaders,
    },
    { unit: "Advisors", role: "Student Advisors", people: advisors },
    ...departments.flatMap((d) => [
      { unit: d.name, role: "Heads", people: d.heads },
      { unit: d.name, role: "Coordinators", people: d.coordinators },
    ]),
  ];
  const roles = groups.filter((g) => g.people.includes(person));
  const results = groups
    .filter((g) => !department || g.unit === department)
    .map((g) => ({
      ...g,
      people: g.people.filter((name) =>
        (name + " " + g.unit + " " + g.role)
          .toLowerCase()
          .includes(query.trim().toLowerCase()),
      ),
    }))
    .filter((g) => g.people.length);
  const assignments = results.reduce((total, g) => total + g.people.length, 0);
  function list(people: string[], prefix?: ReactNode) {
    return (
      <div className="people">
        {people.map((name) => (
          <button
            key={name}
            aria-pressed={person === name}
            onClick={() => show(name)}
          >
            {prefix}
            {name}
          </button>
        ))}
      </div>
    );
  }
  function directoryButton() {
    return (
      <button
        className="cta glass"
        onClick={() => {
          filter("");
          search("");
          open(true);
        }}
      >
        <List />
        Team directory
      </button>
    );
  }
  return (
    <>
      <section className="chapter" id="team">
        <div className="row">
          <div>
            <div className="label">
              06 &nbsp; / &nbsp; Team &nbsp; · &nbsp; Session {label}
            </div>
            <h2>Constellation of minds.</h2>
          </div>
          {directoryButton()}
        </div>
        {sessions.length > 1 && (
          <select
            aria-label="Session"
            onChange={(e) => {
              change(+e.target.value);
              setSelected(-1);
            }}
            value={session}
          >
            {sessions.map((s, i) => (
              <option key={s.label} value={i}>
                {s.label}
              </option>
            ))}
          </select>
        )}
        <h3 className="label">Overall Coordinators cum Club Heads</h3>
        <div className="leaders">
          {leaders.map((name) => (
            <button key={name} onClick={() => show(name)}>
              <span className="monogram">{initials(name)}</span>
              {name}
              <ArrowUpRight />
            </button>
          ))}
        </div>
        <h3 className="label">Student Advisors</h3>
        {list(advisors)}
      </section>
      <section className="chapter" id="departments">
        <div className="row">
          <div>
            <div className="label">Team &nbsp; / &nbsp; {label}</div>
            <h2>Departments.</h2>
          </div>
          {directoryButton()}
        </div>
        <div className="cluster-layout">
          <StarMap
            points={clusters}
            labels={names.map((n) => n.replace(" (PR)", ""))}
            selected={selected}
            select={setSelected}
          />
          <div className="unit" aria-live="polite">
            {selected < 0 ? (
              <>
                <h3>Nine ways to take part.</h3>
                <p>
                  Choose a department to meet its heads and coordinators. Select
                  a name to see where else they contribute.
                </p>
                <button className="inline" onClick={() => setSelected(0)}>
                  Start with Management <ArrowRight />
                </button>
              </>
            ) : (
              <article key={selected}>
                <button className="inline" onClick={() => setSelected(-1)}>
                  <ArrowLeft />
                  All departments
                </button>
                <h3>{names[selected]}</h3>
                {groups
                  .filter((g) => g.unit === names[selected])
                  .map((g) => (
                    <div key={g.role}>
                      <h4 className="label">{g.role}</h4>
                      {list(g.people)}
                    </div>
                  ))}
              </article>
            )}
          </div>
        </div>
      </section>
      <GlassModal
        open={directory}
        onClose={() => open(false)}
        className="glass modal directory"
        ariaLabel="Team directory"
      >
        <div className="directory-top">
          <div className="row">
            <h2>Directory · {label}</h2>
            <Close close={() => open(false)} />
          </div>
          <div className="filters">
            <label>
              <Search size={18} />
              <input
                type="search"
                aria-label="Search team members"
                value={query}
                placeholder="Search names or roles"
                onChange={(e) => search(e.target.value)}
              />
            </label>
            <select
              aria-label="Filter department"
              value={department}
              onChange={(e) => filter(e.target.value)}
            >
              <option value="">All departments</option>
              {["Club leadership", "Advisors", ...names].map((n) => (
                <option key={n}>{n}</option>
              ))}
            </select>
          </div>
          <small role="status">
            {results.length
              ? assignments +
                " role assignment" +
                (assignments === 1 ? "" : "s")
              : "No matches. Try another name or department."}
          </small>
        </div>
        {results.map((g) => (
          <article key={g.unit + g.role}>
            <h3>
              {g.unit} · {g.role}
            </h3>
            {list(g.people, <ChevronRight size={14} />)}
          </article>
        ))}
      </GlassModal>
      <GlassModal
        open={!!person}
        onClose={() => show("")}
        className="glass modal profile"
        ariaLabel={person || "Team profile"}
      >
        <div className="row">
          <span className="label">Antarikhya–JEC · {label}</span>
          <Close close={() => show("")} />
        </div>
        <div className="monogram">{initials(person)}</div>
        <h2>{person}</h2>
        {roles.map((g) => (
          <p key={g.unit + g.role}>
            {g.unit} ·{" "}
            {g.role
              .replace(
                "Overall Coordinators cum Club Heads",
                "Overall Coordinator cum Club Head",
              )
              .replace(/s$/, "")}
          </p>
        ))}
        {["Ritu Raj Bora", "Rituraj Bora"].includes(person) && (
          <small>
            Assignments shown under this spelling in the session roster.
          </small>
        )}
      </GlassModal>
    </>
  );
}
