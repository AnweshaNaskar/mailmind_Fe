import { useEffect, useState } from "react";
import {
  getVendorHealth,
  getVendorAlerts,
  getVendors,
} from "../services/vendorService";

/**
 * Hook: Vendor Health
 */
export function useVendorHealth() {
  const [data, setData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetch() {
      try {
        const res = await getVendorHealth();

        const normalized = res.map((v) => ({
          id: v.vendorId,
          name: v.name,
          score: v.healthScore,
          slaBreached: v.status === "critical",
          openTickets: 0, // still mocked
          trend: v.trend || [],
          status: v.status,
        }));

        setData(normalized);
      } catch (err) {
        console.error("Vendor health error:", err);
        setError(err);
      } finally {
        setIsLoading(false);
      }
    }

    fetch();
  }, []);

  return { data, isLoading, error };
}

/**
 * Hook: SLA Alerts
 */
export function useSlaAlerts() {
  const [data, setData] = useState([]);

  useEffect(() => {
    async function fetchAlerts() {
      try {
        const [alertsRes, vendorsRes] = await Promise.all([
          getVendorAlerts(),
          getVendors(),
        ]);

        const vendorMap = Object.fromEntries(
          vendorsRes.map((v) => [v.vendorId, v.name])
        );

        const formatted = alertsRes
          .filter((a) => !a.resolvedAt)
          .map((a) => ({
            id: a.slaId,
            name: vendorMap[a.vendorId] || a.vendorId,
            responseTime: `+${a.breachHours}h`,
            severity: a.severity,
          }));

        setData(formatted);
      } catch (err) {
        console.error("SLA alerts error:", err);
      }
    }

    fetchAlerts();
  }, []);

  return { data };
}