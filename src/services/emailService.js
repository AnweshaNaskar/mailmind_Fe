import { apiGet } from "./api";

// -----------------------------
// Transform backend → frontend
// -----------------------------
function transformEmail(email) {
  const priorityScoreMap = {
    critical:0.9,
    high: 0.75,
    medium: 0.6,
    low: 0.3,
  };

  return {
    id: email.id,
    subject: email.subject,

    // Backend → frontend mapping
    senderName: email.from_email
      ? email.from_email.split("@")[0]
      : "Unknown",
    sender: email.from_email || "unknown@email.com",

    // Format time nicely
    time: email.receivedAt
      ? new Date(email.receivedAt).toLocaleString()
      : "",

    priority: email.priority || "low",

    // Derived / placeholder fields
    score: priorityScoreMap[email.priority] || 0.3,
    reasoning: "Rule-based prioritization",
    snippet: email.subject || "",

    // Optional extras (not in backend yet)
    tags: [],
  };
}

// -----------------------------
// Fetch sorted emails (PRIMARY)
// -----------------------------
export async function getEmails() {
  const data = await apiGet("/emails/inbox/sorted");

  // Ensure array safety
  if (!Array.isArray(data)) return [];

  return data.map(transformEmail);
}

// -----------------------------
// Fetch raw inbox (no sorting)
// -----------------------------
export async function getRawEmails() {
  const data = await apiGet("/emails/inbox");

  if (!Array.isArray(data)) return [];

  return data.map(transformEmail);
}

// -----------------------------
// Fetch single email by ID
// -----------------------------
export async function getEmailById(emailId) {
  const data = await apiGet(`/emails/${emailId}`);

  // If backend returns error
  if (!data || data.error) {
    throw new Error(data?.error || "Email not found");
  }

  return transformEmail(data);
}

// -----------------------------
// (Optional) Future filter support
// -----------------------------
export async function getFilteredEmails(filter) {
  // NOTE: backend does NOT support this yet
  // you can implement query params later
  const emails = await getEmails();

  if (filter === "all") return emails;

  return emails.filter((e) => e.priority === filter);
}