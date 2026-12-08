"use client";

import { useCallback, useEffect, useState } from "react";
import { useAuth } from "../lib/auth";
import { listReports, markReportResolved } from "../lib/reports";
import type { SafetyReport } from "../lib/types";
import { PillTabs, type TabId } from "./PillTabs";
import { ReportDetail } from "./ReportDetail";
import { ReportForm } from "./ReportForm";
import { ReportsList } from "./ReportsList";

export function AppShell() {
  const { user, signOut } = useAuth();
  const isAdmin = user?.role === "admin";
  const [tab, setTab] = useState<TabId>("new");
  const [reports, setReports] = useState<SafetyReport[]>([]);
  const [loadingReports, setLoadingReports] = useState(false);
    const [reportsError, setReportsError] = useState("");
  const [selected, setSelected] = useState<SafetyReport | null>(null);

  const refreshReports = useCallback(async () => {
    if (!isAdmin) return;
    setLoadingReports(true);
       setReportsError("");
    try {
      const next = await listReports();
      setReports(next);
    } catch (err) {
      setReports([]);
       const code =
        err && typeof err === "object" && "code" in err
          ? String((err as { code?: string }).code)
          : "";
      if (code.includes("permission-denied")) {
        setReportsError(
          "Cannot read reports (permission denied). Publish the updated firestore.rules in Firebase Console, and ensure config/settings.adminEmails includes your admin email.",
        );
      } else {
        setReportsError(
          err instanceof Error ? err.message : "Could not load reportss.",
        );
      }
    } finally {
      setLoadingReports(false);
    }
  }, [isAdmin]);

  useEffect(() => {
    if (tab === "reports" && isAdmin) {
      void refreshReports();
    }
  }, [tab, isAdmin, refreshReports]);

  useEffect(() => {
    if (!isAdmin && tab === "reports") {
      setTab("new");
      setSelected(null);
    }
  }, [isAdmin, tab]);

  function handleTabChange(next: TabId) {
    setSelected(null);
    setTab(next);
  }

  return (
    <div className="app-shell">
      <header className="page-header">
        <div className="page-header-row">
          <div>
            <p className="brand-mark">Nylene</p>
            <h1>Health &amp; Safety Reports</h1>
            <p className="lede">
              {isAdmin
                ? "Submit a new entry or review recent reports across all plant areas."
                : "Enter hazard details to get started. All stations share this intranet application and its data."}
            </p>
          </div>
          <div className="session-chip">
            <div>
              <strong>{user?.email}</strong>
              <span>{isAdmin ? "Admin" : "Operator"}</span>
            </div>
            <button type="button" className="btn-ghost compact" onClick={() => void signOut()}>
              Sign out
            </button>
          </div>
        </div>

        <PillTabs
          active={selected ? "reports" : tab}
          onChange={handleTabChange}
          showReports={!!isAdmin}
        />
      </header>

      <main className="page-main">
        {!isAdmin || (tab === "new" && !selected) ? (
          <section className="panel" aria-label="New safety report">
            <ReportForm
              onSubmitted={() => {
                if (isAdmin) void refreshReports();
              }}
            />
          </section>
        ) : null}

        {isAdmin && tab === "reports" ? (
          <section className="panel" aria-labelledby="reports-heading">
            {selected ? (
              <ReportDetail
                report={selected}
                onBack={() => setSelected(null)}
                onResolved={async (report) => {
                  const updated = await markReportResolved(report.id);
                  if (!updated) {
                    throw new Error("Report not found.");
                  }
                  setSelected(updated);
                  setReports((current) =>
                    current.map((item) =>
                      item.id === updated.id ? updated : item,
                    ),
                  );
                }}
              />
            ) : (
              <>
                <div className="section-head">
                  <h2 id="reports-heading">Reports</h2>
                  <p className="muted">
                    Select a report ID to open full details.
                  </p>
                </div>
                 {reportsError ? (
                  <p className="form-error" role="alert">
                    {reportsError}
                  </p>
                ) : null}
                <ReportsList
                  reports={reports}
                  loading={loadingReports}
                  onSelect={setSelected}
                />
              </>
            )}
          </section>
        ) : null}
      </main>
    </div>
  );
}
