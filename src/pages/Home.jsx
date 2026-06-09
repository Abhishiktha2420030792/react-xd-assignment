import { useNavigate } from "react-router-dom";
import Card from "../components/Card/Card";
import BottomNav from "../components/BottomNav/BottomNav";
import "./Home.css";

const QUICK_STATS = [
  {
    label: "Calories",
    value: "1,840",
    unit: "kcal",
    icon: "🔥",
    color: "coral",
  },
  {
    label: "Steps",
    value: "9,240",
    unit: "steps",
    icon: "👟",
    color: "sky",
  },
  {
    label: "Active",
    value: "48",
    unit: "min",
    icon: "⚡",
    color: "accent",
  },
];

const UPCOMING = [
  {
    title: "Upper Body Blast",
    time: "Today, 6:00 AM",
    duration: "45 min",
    level: "Hard",
    tag: "Strength",
  },
  {
    title: "Evening Run",
    time: "Today, 7:00 PM",
    duration: "30 min",
    level: "Moderate",
    tag: "Cardio",
  },
];

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="home-screen">
        <div className="home-hero">
        <div className="home-greeting">
          <span className="home-greeting-time">
            Good morning 👋
          </span>
          <h1 className="home-name">Alex Rivera</h1>
        </div>

        <button
          className="home-avatar"
          aria-label="Profile"
          onClick={() => navigate("/screen3")}
        >
          <span className="home-avatar-initials">AR</span>
        </button>
      </div>

      <div className="home-ring-section">
        <div className="ring-wrapper">
          <svg
            className="ring-svg"
            viewBox="0 0 120 120"
            width="120"
            height="120"
            aria-hidden="true"
          >
            <circle
              cx="60"
              cy="60"
              r="50"
              fill="none"
              stroke="rgba(255,255,255,0.06)"
              strokeWidth="10"
            />

            <circle
              cx="60"
              cy="60"
              r="50"
              fill="none"
              stroke="url(#ringGrad)"
              strokeWidth="10"
              strokeLinecap="round"
              strokeDasharray="314"
              strokeDashoffset="78"
              transform="rotate(-90 60 60)"
            />

            <defs>
              <linearGradient
                id="ringGrad"
                x1="0"
                y1="0"
                x2="1"
                y2="1"
              >
                <stop offset="0%" stopColor="#C8FF57" />
                <stop offset="100%" stopColor="#57C8FF" />
              </linearGradient>
            </defs>
          </svg>

          <div className="ring-center">
            <span className="ring-pct">75%</span>
            <span className="ring-pct-label">
              daily goal
            </span>
          </div>
        </div>

        <div className="ring-details">
          <p className="ring-headline">
            You're crushing it!
          </p>

          <p className="ring-sub">
            3 of 4 workouts done this week.
            One more to hit your weekly target.
          </p>

          <button
            className="ring-cta"
            onClick={() => navigate("/screen1")}
          >
            View Plan →
          </button>
        </div>
      </div>

      <section className="home-section">
        <h2 className="section-title">
          Today at a Glance
        </h2>

        <div className="stats-row">
          {QUICK_STATS.map((s) => (
            <Card
              key={s.label}
              className={`stat-card stat-card--${s.color}`}
            >
              <span className="stat-icon">
                {s.icon}
              </span>

              <span className="stat-value">
                {s.value}
              </span>

              <span className="stat-unit">
                {s.unit}
              </span>

              <span className="stat-label">
                {s.label}
              </span>
            </Card>
          ))}
        </div>
      </section>

      <section className="home-section">
        <div className="section-header">
          <h2 className="section-title">
            Upcoming Workouts
          </h2>

          <button
            className="section-link"
            onClick={() => navigate("/screen2")}
          >
            See All
          </button>
        </div>

        <div className="upcoming-list">
          {UPCOMING.map((workout) => (
            <Card
              key={workout.title}
              className="upcoming-card"
              onClick={() => navigate("/screen2")}
            >
              <div className="upcoming-info">
                <span className="upcoming-tag">
                  {workout.tag}
                </span>

                <h3 className="upcoming-title">
                  {workout.title}
                </h3>

                <p className="upcoming-meta">
                  {workout.time} · {workout.duration}
                </p>
              </div>

              <div className="upcoming-right">
                <span
                  className={`upcoming-level upcoming-level--${workout.level.toLowerCase()}`}
                >
                  {workout.level}
                </span>

                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M9 18l6-6-6-6" />
                </svg>
              </div>
            </Card>
          ))}
        </div>
      </section>

      <div className="home-bottom-pad" />

      <BottomNav />
    </div>
  );
}