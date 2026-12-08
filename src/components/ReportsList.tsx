"use client";

import type { SafetyReport } from "../lib/types";

interface ReportsListProps {
  reports: SafetyReport[];
  loading: boolean;
  onSelect: (report: SafetyReport) => void;
}

function formatWhen(iso: string) {
  try {
    return new Intl.DateTimeFormat(undefined, {
      dateStyle: "medium",
      timeStyle: "short",
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

export function ReportsList({ reports, loading, onSelect }: ReportsListProps) {
  if (loading) {
    return <p className="muted">Loading reports…</p>;
  }

  if (!reports.length) {
    return (
      <div className="empty-state">
        <h2>No reports yet</h2>
        <p>Submitted operator entries will appear here with a report ID.</p>
      </div>
    );
  }

  return (
    <ul className="report-list">
      {reports.map((report) => (
        <li key={report.id}>
          <button
            type="button"
            className="report-row"
            onClick={() => onSelect(report)}
          >
            <div className="report-row-top">
              <span className="report-id">{report.reportNumber}</span>
              <span className="report-type">{report.reportType}</span>
              {report.resolved ? (
                <span className="status-pill is-resolved">Resolved</span>
              ) : null}
            </div>
            <div className="report-row-meta">
              <span>{report.plantArea}</span>
              <span aria-hidden="true">·</span>
              <span>{report.specificLocation}</span>
            </div>
            <div className="report-row-foot">
              <span>{report.operatorName}</span>
              <time dateTime={report.createdAt}>
                {formatWhen(report.createdAt)}
              </time>
            </div>
          </button>
        </li>
      ))}
    </ul>
  );
}
