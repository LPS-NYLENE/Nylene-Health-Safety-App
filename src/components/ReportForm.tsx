"use client";

import { useState, type FormEvent } from "react";
import { useAuth } from "../lib/auth";
import { submitReport } from "../lib/reports";
import {
  PLANT_AREAS,
  REPORT_TYPES,
  type PlantArea,
  type ReportType,
} from "../lib/types";

interface ReportFormProps {
  onSubmitted?: () => void;
}

export function ReportForm({ onSubmitted }: ReportFormProps) {
  const { user } = useAuth();
  const [reportType, setReportType] = useState<ReportType | "">("");
  const [plantArea, setPlantArea] = useState<PlantArea | "">("");
  const [specificLocation, setSpecificLocation] = useState("");
  const [description, setDescription] = useState("");
  const [immediateAction, setImmediateAction] = useState("");
  const [operatorName, setOperatorName] = useState("");
  const [photoFile, setPhotoFile] = useState<File | null>(null);
  const [accuracyConfirmed, setAccuracyConfirmed] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  function resetForm() {
    setReportType("");
    setPlantArea("");
    setSpecificLocation("");
    setDescription("");
    setImmediateAction("");
    setOperatorName("");
    setPhotoFile(null);
    setAccuracyConfirmed(false);
  }

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!user) return;
    setError("");
    setSuccess("");

    if (!reportType || !plantArea) {
      setError("Please complete all required fields.");
      return;
    }

    setBusy(true);
    try {
      const report = await submitReport(
        {
          reportType,
          plantArea,
          specificLocation,
          description,
          immediateAction,
          operatorName,
          photoFile,
          accuracyConfirmed,
        },
        user,
      );
      setSuccess(`Report ${report.reportNumber} submitted successfully.`);
      resetForm();
      onSubmitted?.();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not submit report.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <form className="report-form" onSubmit={onSubmit}>
      <label>
        <span>What are you reporting?</span>
        <select
          value={reportType}
          onChange={(e) => setReportType(e.target.value as ReportType | "")}
          required
        >
          <option value="" disabled>
            Select report type
          </option>
          {REPORT_TYPES.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
      </label>

      <label>
        <span>Plant Area</span>
        <select
          value={plantArea}
          onChange={(e) => setPlantArea(e.target.value as PlantArea | "")}
          required
        >
          <option value="" disabled>
            Select plant area
          </option>
          {PLANT_AREAS.map((area) => (
            <option key={area} value={area}>
              {area}
            </option>
          ))}
        </select>
      </label>

      <label>
        <span>Specific Location</span>
        <input
          type="text"
          value={specificLocation}
          onChange={(e) => setSpecificLocation(e.target.value)}
          placeholder="e.g. Line 2 north exit"
          required
        />
      </label>

      <label>
        <span>Description of Occurrence</span>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={4}
          placeholder="Describe what happened or what you observed"
          required
        />
      </label>

      <label>
        <span>What immediate action was taken?</span>
        <textarea
          value={immediateAction}
          onChange={(e) => setImmediateAction(e.target.value)}
          rows={3}
          placeholder="Steps taken to control the hazard"
          required
        />
      </label>

      <label>
        <span>Operator Name</span>
        <input
          type="text"
          value={operatorName}
          onChange={(e) => setOperatorName(e.target.value)}
          placeholder="Your full name"
          required
        />
      </label>

      <label className="file-field">
        <span>Attach photo</span>
        <input
          type="file"
          accept="image/*"
          onChange={(e) => setPhotoFile(e.target.files?.[0] ?? null)}
        />
        {photoFile ? (
          <em className="file-name">{photoFile.name}</em>
        ) : (
          <em className="file-hint">Optional — JPG, PNG, or HEIC</em>
        )}
      </label>

      <label className="check-row">
        <input
          type="checkbox"
          checked={accuracyConfirmed}
          onChange={(e) => setAccuracyConfirmed(e.target.checked)}
          required
        />
        <span>
          I have provided accurate information and understand this form is not
          for emergency reporting.
        </span>
      </label>

      {error ? <p className="form-error">{error}</p> : null}
      {success ? <p className="form-success">{success}</p> : null}

      <button type="submit" className="btn-primary" disabled={busy}>
        {busy ? "Submitting…" : "Submit report"}
      </button>
    </form>
  );
}
