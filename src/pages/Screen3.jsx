import React, { useState } from "react";
import Header from "../components/Header/Header";
import BottomNav from "../components/BottomNav/BottomNav";
import Card from "../components/Card/Card";
import Button from "../components/Button/Button";
import "./Screen3.css";
const profileData = {
  name: "Alex Rivera",
  role: "Product Designer",
  email: "alex.rivera@studio.io",
  location: "San Francisco, CA",
  joined: "March 2023",
  avatar: "AR",
  stats: [
    { label: "Projects", value: "24" },
    { label: "Completed", value: "18" },
    { label: "Reviews", value: "4.9" },
  ],
};

const settingsSections = [
  {
    title: "Account",
    items: [
      { icon: "👤", label: "Edit Profile", action: true },
      { icon: "🔒", label: "Change Password", action: true },
      { icon: "📧", label: "Email Preferences", action: true },
    ],
  },
  {
    title: "Preferences",
    items: [
      { icon: "🌙", label: "Dark Mode", toggle: true, value: false },
      { icon: "🔔", label: "Notifications", toggle: true, value: true },
      { icon: "🌐", label: "Language", value: "English", action: true },
    ],
  },
  {
    title: "Support",
    items: [
      { icon: "❓", label: "Help Center", action: true },
      { icon: "💬", label: "Send Feedback", action: true },
      { icon: "📄", label: "Privacy Policy", action: true },
    ],
  },
];

export default function Screen3() {
  const [toggles, setToggles] = useState({ "Dark Mode": false, Notifications: true });

  const handleToggle = (label) => {
    setToggles((prev) => ({ ...prev, [label]: !prev[label] }));
  };

  return (
    <div className="screen3">
      <Header title="Profile" showBack={false} />

      <div className="screen3__body">
        <Card className="screen3__profile-card">
          <div className="screen3__avatar-wrap">
            <div className="screen3__avatar">{profileData.avatar}</div>
            <button className="screen3__avatar-edit">✏️</button>
          </div>

          <div className="screen3__profile-info">
            <h2 className="screen3__name">{profileData.name}</h2>
            <p className="screen3__role">{profileData.role}</p>
            <p className="screen3__email">{profileData.email}</p>
          </div>

          <div className="screen3__stats">
            {profileData.stats.map((stat, i) => (
              <React.Fragment key={stat.label}>
                {i > 0 && <div className="screen3__stat-divider" />}
                <div className="screen3__stat">
                  <span className="screen3__stat-value">{stat.value}</span>
                  <span className="screen3__stat-label">{stat.label}</span>
                </div>
              </React.Fragment>
            ))}
          </div>
        </Card>

        <div className="screen3__meta-row">
          <div className="screen3__meta-item">
            <span className="screen3__meta-icon">📍</span>
            <span className="screen3__meta-text">{profileData.location}</span>
          </div>
          <div className="screen3__meta-item">
            <span className="screen3__meta-icon">📅</span>
            <span className="screen3__meta-text">Joined {profileData.joined}</span>
          </div>
        </div>

        {settingsSections.map((section) => (
          <div key={section.title} className="screen3__section">
            <h3 className="screen3__section-title">{section.title}</h3>
            <Card className="screen3__settings-card">
              {section.items.map((item, idx) => (
                <div
                  key={item.label}
                  className={`screen3__setting-row${idx < section.items.length - 1 ? " screen3__setting-row--bordered" : ""}`}
                >
                  <div className="screen3__setting-left">
                    <span className="screen3__setting-icon">{item.icon}</span>
                    <span className="screen3__setting-label">{item.label}</span>
                  </div>
                  <div className="screen3__setting-right">
                    {item.toggle ? (
                      <button
                        className={`screen3__toggle${toggles[item.label] ? " screen3__toggle--on" : ""}`}
                        onClick={() => handleToggle(item.label)}
                        aria-label={`Toggle ${item.label}`}
                      >
                        <span className="screen3__toggle-thumb" />
                      </button>
                    ) : (
                      <>
                        {item.value && (
                          <span className="screen3__setting-value">{item.value}</span>
                        )}
                        <span className="screen3__chevron">›</span>
                      </>
                    )}
                  </div>
                </div>
              ))}
            </Card>
          </div>
        ))}

        <Button variant="outline" fullWidth className="screen3__signout-btn">
          Sign Out
        </Button>
      </div>

      <BottomNav />
    </div>
  );
}