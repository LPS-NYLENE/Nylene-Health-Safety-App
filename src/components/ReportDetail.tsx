"use client";

import { useState } from "react";
import type { SafetyReport } from "../lib/types";

interface ReportDetailProps {
  report: SafetyReport;
  onBack: () => void;
  onResolved: (report: SafetyReport) => Promise<void> | void;
}

function formatWhen(iso: string) {
  try {
    return new Intl.DateTimeFormat(undefined, {
      dateStyle: "full",
      timeStyle: "short",
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

export function ReportDetail({ report, onBack, onResolved }: ReportDetailProps) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function handleResolve() {
    if (report.resolved || busy) return;
    setError("");
    setBusy(true);
    try {
      await onResolved(report);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not mark resolved.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <article className="report-detail">
      <button type="button" className="back-link" onClick={onBack}>
        ← Back to reports
      </button>

      <header className="detail-header">
        <div className="detail-header-top">
          <p className="report-id">{report.reportNumber}</p>
          {report.resolved ? (
            <span className="status-pill is-resolved">Resolved</span>
          ) : null}
        </div>
        <h2>{report.reportType}</h2>
        <p className="muted">{formatWhen(report.createdAt)}</p>
      </header>

      <dl className="detail-grid">
        <div>
          <dt>Plant Area</dt>
          <dd>{report.plantArea}</dd>
        </div>
        <div>
          <dt>Specific Location</dt>
          <dd>{report.specificLocation}</dd>
        </div>
        <div>
          <dt>Operator Name</dt>
          <dd>{report.operatorName}</dd>
        </div>
        <div>
          <dt>Submitted by</dt>
          <dd>{report.createdByEmail}</dd>
        </div>
        <div className="full">
          <dt>Description of Occurrence</dt>
          <dd>{report.description}</dd>
        </div>
        <div className="full">
          <dt>Immediate action taken</dt>
          <dd>{report.immediateAction}</dd>
        </div>
      </dl>

      {report.photoUrl ? (
        <figure className="detail-photo">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={report.photoUrl} alt={report.photoName || "Attached photo"} />
          {report.photoName ? <figcaption>{report.photoName}</figcaption> : null}
        </figure>
      ) : (
        <p className="muted">No photo attached.</p>
      )}

      <div className="detail-actions">
        {report.resolved ? (
          <p className="form-success">This report is marked resolved.</p>
        ) : (
          <button
            type="button"
            className="btn-resolved"
            disabled={busy}
            onClick={() => void handleResolve()}
          >
            {busy ? "Saving…" : "Resolved?"}
          </button>
        )}
        {error ? <p className="form-error">{error}</p> : null}
      </div>
    </article>
  );
}
