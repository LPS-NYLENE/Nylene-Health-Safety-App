"use client";

import type { SafetyReport } from "../lib/types";

interface ReportDetailProps {
  report: SafetyReport;
  onBack: () => void;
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

export function ReportDetail({ report, onBack }: ReportDetailProps) {
  return (
    <article className="report-detail">
      <button type="button" className="back-link" onClick={onBack}>
        ← Back to reports
      </button>

      <header className="detail-header">
        <p className="report-id">{report.reportNumber}</p>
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
    </article>
  );
}
