import { apiGet } from "./api";

// Main dashboard data
export async function getVendorHealth() {
  return apiGet("/vendors/health");
}

// SLA alerts
export async function getVendorAlerts() {
  return apiGet("/vendors/sla-breaches");
}

// Vendor metadata (for name mapping)
export async function getVendors() {
  return apiGet("/vendors");
}

// Trend chart
export async function getVendorHistory(vendorId, days = 30) {
  return apiGet(`/vendors/${vendorId}/health-history?days=${days}`);
}