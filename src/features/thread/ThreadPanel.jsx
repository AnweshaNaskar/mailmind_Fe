// features/thread/ThreadPanel.jsx
import { useState, useEffect } from "react";
import SectionLabel from "../../components/SectionLabel";
import ThreadList from "./ThreadList";
import ThreadDetail from "./ThreadDetail";

const MOCK_THREADS = [
  {
    id: 1,
    title: "Payment issue with invoice #2341",
    lastMessage: "Still waiting for refund update",
    updatedAt: "2h ago",
  },
  {
    id: 2,
    title: "New feature request: dark mode",
    lastMessage: "Would be great for night usage",
    updatedAt: "5h ago",
  },
  {
    id: 3,
    title: "Bug: login redirect loop",
    lastMessage: "Happens only on Safari",
    updatedAt: "1d ago",
  },
];

export default function ThreadPanel() {
  const [selected, setSelected] = useState(null);
  const [activeTab, setActiveTab] = useState("threads");

  // 🔹 Category email state
  const [categoryData, setCategoryData] = useState(null);
  const [loadingCategories, setLoadingCategories] = useState(false);

  const threads = MOCK_THREADS;

  // 🔹 Fetch category emails
  useEffect(() => {
    if (activeTab === "categories") {
      setLoadingCategories(true);

      fetch("http://127.0.0.1:8000/api/emails/categories")
        .then((res) => res.json())
        .then((data) => {
          setCategoryData(data);
        })
        .catch((err) => {
          console.error("Failed to load categories", err);
        })
        .finally(() => setLoadingCategories(false));
    }
  }, [activeTab]);

  return (
    <div className="flex flex-col h-full min-h-0">
      {/* 🔹 Tabs */}
      <div className="flex border-b border-zinc-200">
        <button
          onClick={() => setActiveTab("threads")}
          className={`px-4 py-2 text-sm ${
            activeTab === "threads"
              ? "border-b-2 border-black font-medium"
              : "text-zinc-500"
          }`}
        >
          Threads
        </button>

        <button
          onClick={() => setActiveTab("categories")}
          className={`px-4 py-2 text-sm ${
            activeTab === "categories"
              ? "border-b-2 border-black font-medium"
              : "text-zinc-500"
          }`}
        >
          Categories
        </button>
      </div>

      {/* 🔹 Tab Content */}
      {activeTab === "threads" ? (
        <div className="flex flex-1 min-h-0">
          {/* Thread list */}
          <div
            className={`flex flex-col border-r border-zinc-100 ${
              selected ? "w-[340px] flex-shrink-0" : "flex-1"
            }`}
          >
            <div className="px-4 py-3 border-b border-zinc-50">
              <SectionLabel count={threads?.length}>
                Active Threads
              </SectionLabel>
            </div>

            <div className="flex-1 overflow-y-auto">
            <ThreadList
              threads={threads}
              selectedId={selected?.id}   // ✅ compare by id
              onSelect={setSelected}      // ✅ pass setter directly
            />
            </div>
          </div>

          {/* Detail */}
          <div className="flex-1 overflow-y-auto">
            <ThreadDetail thread={selected} />
          </div>
        </div>
      ) : (
        <div className="p-4 overflow-y-auto flex-1">
          <SectionLabel>Email Categories</SectionLabel>

          {loadingCategories && (
            <div className="text-sm text-zinc-500 mt-2">
              Loading categories...
            </div>
          )}

          {!loadingCategories && categoryData && (
            <div className="space-y-6 mt-4">
              {Object.entries(categoryData).map(([category, emails]) => (
                <div key={category}>
                  <h3 className="text-sm font-semibold capitalize mb-2">
                    {category}
                  </h3>

                  <div className="border rounded-lg divide-y">
                    {emails.map((email) => (
                      <div
                        key={email.id}
                        className="p-3 hover:bg-zinc-50 cursor-pointer"
                      >
                        <div className="text-sm font-medium">
                          {email.subject}
                        </div>
                        <div className="text-xs text-zinc-500">
                          {email.from_email}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {!loadingCategories && !categoryData && (
            <div className="text-sm text-red-500 mt-2">
              Failed to load category emails
            </div>
          )}
        </div>
      )}
    </div>
  );
}