import React, { useState } from "react";
import Header from "../components/Header/Header";
import BottomNav from "../components/BottomNav/BottomNav";
import Card from "../components/Card/Card";
import Button from "../components/Button/Button";
import "./Screen2.css";

const categories = ["All", "Design", "Development", "Marketing", "Analytics"];

const projects = [
  {
    id: 1,
    title: "Brand Identity Redesign",
    category: "Design",
    progress: 78,
    due: "Jun 18",
    priority: "High",
    members: 3,
    color: "#6366f1",
  },
  {
    id: 2,
    title: "API Integration Sprint",
    category: "Development",
    progress: 45,
    due: "Jun 22",
    priority: "Medium",
    members: 5,
    color: "#0ea5e9",
  },
  {
    id: 3,
    title: "Q3 Campaign Launch",
    category: "Marketing",
    progress: 92,
    due: "Jun 14",
    priority: "High",
    members: 4,
    color: "#f59e0b",
  },
  {
    id: 4,
    title: "Dashboard Analytics",
    category: "Analytics",
    progress: 31,
    due: "Jul 02",
    priority: "Low",
    members: 2,
    color: "#22c55e",
  },
  {
    id: 5,
    title: "Mobile App Prototype",
    category: "Design",
    progress: 60,
    due: "Jun 28",
    priority: "Medium",
    members: 3,
    color: "#ec4899",
  },
];

const priorityColor = { High: "#ef4444", Medium: "#f59e0b", Low: "#22c55e" };

export default function Screen2() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <div className="screen2">
      <Header title="Projects" showBack={false} />

      <div className="screen2__body">
        <div className="screen2__top">
          <div className="screen2__summary">
            <div className="screen2__summary-item">
              <span className="screen2__summary-num">{projects.length}</span>
              <span className="screen2__summary-lbl">Total</span>
            </div>
            <div className="screen2__summary-divider" />
            <div className="screen2__summary-item">
              <span className="screen2__summary-num">
                {projects.filter((p) => p.priority === "High").length}
              </span>
              <span className="screen2__summary-lbl">High Priority</span>
            </div>
            <div className="screen2__summary-divider" />
            <div className="screen2__summary-item">
              <span className="screen2__summary-num">
                {projects.filter((p) => p.progress >= 75).length}
              </span>
              <span className="screen2__summary-lbl">Near Done</span>
            </div>
          </div>
        </div>

        <div className="screen2__categories">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`screen2__cat-btn${activeCategory === cat ? " screen2__cat-btn--active" : ""}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="screen2__projects">
          {filtered.map((project) => (
            <Card key={project.id} className="screen2__project-card">
              <div className="screen2__project-header">
                <div
                  className="screen2__project-dot"
                  style={{ background: project.color }}
                />
                <div className="screen2__project-meta">
                  <span
                    className="screen2__priority-badge"
                    style={{ color: priorityColor[project.priority] }}
                  >
                    {project.priority}
                  </span>
                  <span className="screen2__project-due">Due {project.due}</span>
                </div>
              </div>

              <h3 className="screen2__project-title">{project.title}</h3>
              <p className="screen2__project-category">{project.category}</p>

              <div className="screen2__progress-row">
                <span className="screen2__progress-label">Progress</span>
                <span className="screen2__progress-pct">{project.progress}%</span>
              </div>
              <div className="screen2__progress-track">
                <div
                  className="screen2__progress-fill"
                  style={{
                    width: `${project.progress}%`,
                    background: project.color,
                  }}
                />
              </div>

              <div className="screen2__project-footer">
                <div className="screen2__members">
                  {Array.from({ length: project.members }).map((_, i) => (
                    <div
                      key={i}
                      className="screen2__member-avatar"
                      style={{ zIndex: project.members - i }}
                    />
                  ))}
                  <span className="screen2__members-count">
                    {project.members} members
                  </span>
                </div>
                <Button variant="ghost" size="sm">
                  View
                </Button>
              </div>
            </Card>
          ))}
        </div>

        <Button variant="primary" fullWidth>
          + New Project
        </Button>
      </div>

      <BottomNav />
    </div>
  );
}