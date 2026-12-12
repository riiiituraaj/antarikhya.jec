"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import {
  departments,
  teamMembers,
  type Department,
} from "@/components/sections/team/teamData";

export default function TeamDirectory() {
  const [department, setDepartment] = useState<Department>("All");
  const [query, setQuery] = useState("");
  const members = teamMembers.filter(
    (member) =>
      (department === "All" || member.department === department) &&
      [member.name, member.role, member.department, ...member.skills]
        .join(" ")
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
  );
  return (
    <section
      className="chapter team-section"
      id="team"
      aria-labelledby="team-title"
    >
      <div className="section-shell">
        <p className="section-kicker">
          Nebula <span>/</span> Our team
        </p>
        <div className="team-heading section-heading">
          <h2 className="section-title" id="team-title">
            Meet the <em>explorers.</em>
          </h2>
          <p className="section-intro">
            The students, builders and dreamers behind Antarikhya.
          </p>
        </div>
        <div className="directory-tools">
          <div
            role="group"
            aria-label="Filter team by department"
            className="filter-bar"
          >
            {departments.map((item) => (
              <button
                key={item}
                aria-pressed={item === department}
                onClick={() => setDepartment(item)}
              >
                {item}
              </button>
            ))}
          </div>
          <label className="team-search">
            <Search size={16} />
            <input
              type="search"
              aria-label="Search team members"
              placeholder="Search members"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
          </label>
        </div>
        <p className="directory-count meta" role="status">
          {members.length} of {teamMembers.length} members
        </p>
        <div className="team-grid">
          {members.map((member) => (
            <article key={member.id}>
              <div className="member-initials" aria-hidden="true">
                {member.name
                  .split(" ")
                  .map((part) => part[0])
                  .join("")}
              </div>
              <div>
                <span className="meta">{member.department}</span>
                <h3>{member.name}</h3>
                <p>{member.role}</p>
                <small>{member.skills.join(" · ")}</small>
              </div>
            </article>
          ))}
        </div>
        {!members.length && (
          <p className="team-empty">
            No team members match this search. Try another name or department.
          </p>
        )}
      </div>
    </section>
  );
}
