"use client";

type TabId = "new" | "reports";

interface PillTabsProps {
  active: TabId;
  onChange: (tab: TabId) => void;
  showReports: boolean;
}

export function PillTabs({ active, onChange, showReports }: PillTabsProps) {
  return (
    <div className="pill-tabs" role="tablist" aria-label="Main sections">
      <button
        type="button"
        role="tab"
        aria-selected={active === "new"}
        className={`pill-tab ${active === "new" ? "is-active" : ""}`}
        onClick={() => onChange("new")}
      >
        New Entry
      </button>
      {showReports ? (
        <button
          type="button"
          role="tab"
          aria-selected={active === "reports"}
          className={`pill-tab ${active === "reports" ? "is-active" : ""}`}
          onClick={() => onChange("reports")}
        >
          Reports
        </button>
      ) : null}
    </div>
  );
}

export type { TabId };
