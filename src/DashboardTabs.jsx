import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

import InboxPanel from "./features/inbox/InboxPanel";
import VendorPanel from "./features/vendor/VendorPanel";
import ThreadPanel from "./features/thread/ThreadPanel";
import FocusList from "./features/digest/FocusList";
import DigestPanel from "./features/digest/DigestPanel";

function TabButton({ active, onClick, children }) {
  return (
    <button
      onClick={onClick}
      className={`relative px-5 py-2 rounded-full text-sm font-medium transition-all duration-300
      ${active ? "text-black" : "text-gray-600 hover:text-black"}`}
    >
      {/* animated active indicator */}
      {active && (
        <motion.span
          layoutId="activeTab"
          className="absolute inset-0 rounded-full bg-white/70 backdrop-blur-md shadow-md border border-gray-200 -z-10"
          transition={{ type: "spring", stiffness: 500, damping: 35 }}
        />
      )}

      {children}
    </button>
  );
}

export function DashboardTabs() {
  const [tab, setTab] = useState("inbox");

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 p-6">
      <div className="max-w-6xl mx-auto">
        
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-semibold tracking-tight text-gray-900">
            MailMind
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Intelligent workflow dashboard
          </p>
        </div>

        {/* Glass Tab Bar */}
        <div className="flex justify-center mb-6">
          <div className="flex gap-2 p-1 rounded-full bg-white/40 backdrop-blur-md border border-white/30 shadow-sm">
            <TabButton active={tab === "inbox"} onClick={() => setTab("inbox")}>
              Priority Inbox
            </TabButton>
            <TabButton active={tab === "vendor"} onClick={() => setTab("vendor")}>
              Vendor Health
            </TabButton>
            <TabButton active={tab === "thread"} onClick={() => setTab("thread")}>
              Thread Intel
            </TabButton>
            <TabButton active={tab === "digest"} onClick={() => setTab("digest")}>
              Smart Digest
            </TabButton>
          </div>
        </div>

        {/* Animated Panel */}
        <div className="p-5 rounded-2xl bg-white/70 backdrop-blur-md border border-white/40 shadow-lg min-h-[420px]">
          <AnimatePresence mode="wait">
            {tab === "inbox" && (
              <motion.div
                key="inbox"
                initial={{ opacity: 0, y: 10, filter: "blur(4px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -10, filter: "blur(4px)" }}
                transition={{ duration: 0.25 }}
              >
                <InboxPanel />
              </motion.div>
            )}

            {tab === "vendor" && (
              <motion.div
                key="vendor"
                initial={{ opacity: 0, y: 10, filter: "blur(4px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -10, filter: "blur(4px)" }}
                transition={{ duration: 0.25 }}
              >
                <VendorPanel />
              </motion.div>
            )}

            {tab === "thread" && (
              <motion.div
                key="thread"
                initial={{ opacity: 0, y: 10, filter: "blur(4px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -10, filter: "blur(4px)" }}
                transition={{ duration: 0.25 }}
              >
                <ThreadPanel />
              </motion.div>
            )}

            {tab === "digest" && (
              <motion.div
                key="digest"
                initial={{ opacity: 0, y: 10, filter: "blur(4px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -10, filter: "blur(4px)" }}
                transition={{ duration: 0.25 }}
              >
                <DigestPanel />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}