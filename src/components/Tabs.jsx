import { useEffect } from "react";

export default function Tabs({ activeTab, setActiveTab }) {
  const tabs = [
    { key: "inbox", label: "◈ Priority Inbox", badge: "12" },
    { key: "vendor", label: "◎ Vendor Health", badge: "3 alerts" },
    { key: "thread", label: "⊞ Thread Intel", badge: "5" },
    { key: "digest", label: "◐ Smart Digest", badge: "today" },
  ];

  // ✅ Load saved tab on first render
  useEffect(() => {
    const savedTab = localStorage.getItem("activeTab");
    if (savedTab) {
      setActiveTab(savedTab);
    }
  }, []);

  // ✅ Save + side effects whenever tab changes
  useEffect(() => {
    if (activeTab) {
      localStorage.setItem("activeTab", activeTab);

      // Example side-effect (replace with API calls later)
      console.log("Switched to tab:", activeTab);

      // 👉 Here you can trigger backend fetch per tab
      // fetch(`/api/${activeTab}`)
    }
  }, [activeTab]);

  return (
    <div className="tabs">
      {tabs.map((tab) => (
        <div
          key={tab.key}
          className={`tab ${activeTab === tab.key ? "active" : ""}`}
          onClick={() => setActiveTab(tab.key)}
        >
          <span>{tab.label}</span>
          <span className="tab-badge">{tab.badge}</span>
        </div>
      ))}
    </div>
  );
}