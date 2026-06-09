import React from "react";
import Header from "../components/Header/Header";
import BottomNav from "../components/BottomNav/BottomNav";
import "./Screen1.css";
const stats = [
  {
    icon: "🔥",
    value: "1,280",
    label: "Calories Burned",
  },
  {
    icon: "👟",
    value: "8,432",
    label: "Steps Today",
  },
];

const activities = [
  {
    name: "Morning Run",
    time: "6:30 AM",
    value: "5.2 km",
    color: "green",
  },
  {
    name: "Gym Workout",
    time: "10:00 AM",
    value: "45 min",
    color: "blue",
  },
  {
    name: "Yoga Session",
    time: "7:00 PM",
    value: "30 min",
    color: "amber",
  },
];

export default function Screen1() {
  return (
    <div className="screen1">
      <Header title="Dashboard" showBack={false} />

      <div className="screen1__content">
        <div className="screen1__hero">
          <div className="screen1__hero-label">
            Daily Progress
          </div>

          <h1 className="screen1__hero-title">
            Stay Active,
            <br />
            Stay Healthy
          </h1>

          <p className="screen1__hero-desc">
            Track your workouts, monitor your progress,
            and achieve your fitness goals.
          </p>

          <button className="screen1__hero-btn">
            Start Workout →
          </button>
        </div>

        <section>
          <h2 className="screen1__section-title">
            Today's Stats
          </h2>

          <div className="screen1__stats">
            {stats.map((stat, index) => (
              <div key={index} className="screen1__stat-card">
                <div className="screen1__stat-icon">
                  {stat.icon}
                </div>

                <div className="screen1__stat-value">
                  {stat.value}
                </div>

                <div className="screen1__stat-label">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="screen1__section-title">
            Recent Activity
          </h2>

          <div className="screen1__activity">
            {activities.map((activity, index) => (
              <div
                key={index}
                className="screen1__activity-item"
              >
                <div
                  className={`screen1__activity-dot screen1__activity-dot--${activity.color}`}
                />

                <div className="screen1__activity-info">
                  <div className="screen1__activity-name">
                    {activity.name}
                  </div>

                  <div className="screen1__activity-time">
                    {activity.time}
                  </div>
                </div>

                <div className="screen1__activity-value">
                  {activity.value}
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      <BottomNav />
    </div>
  );
}