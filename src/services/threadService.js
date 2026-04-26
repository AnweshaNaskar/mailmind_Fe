import { apiGet } from "./api";

// Get all threads
function transformThreadDetail(t) {
  const lastMsg = t.messages?.[t.messages.length - 1];

  return {
    ...t,

    // keep UI compatibility
    subject: t.subject,
    messageCount: t.messages?.length || 0,
    lastActivity: t.last_updated,

    // 🔥 MOCK AI DATA (since backend doesn't provide it)
    summary:
      lastMsg?.body ||
      "Conversation between participants regarding this thread.",

    actionItems: [
      {
        id: "a1",
        text: "Follow up with vendor",
        owner: "You",
        done: false,
      },
      {
        id: "a2",
        text: "Verify invoice details",
        owner: "Finance",
        done: false,
      },
    ],

    sentimentTimeline: (t.messages || []).map((m, i) => ({
      time: new Date(m.timestamp).toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
      label: m.body.slice(0, 40),
      score: i % 2 === 0 ? 0.3 : -0.2, // mock sentiment
    })),
  };
}
export async function getThreads() {
  const res = await apiGet("/threads");
  return res.data; // ✅ FIX
}

// Get thread details
export async function getThreadById(threadId) {
  return apiGet(`/threads/${threadId}`);
}

export async function getThreadIntel(threadId) {
  const res = await apiGet(`/threads/${threadId}`);
  return transformThreadDetail(res.data);
}