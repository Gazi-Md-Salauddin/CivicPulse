
"use client";

import { Suspense, useCallback, useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { useParams, useRouter } from "next/navigation";
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  Image as ImageIcon,
  MapPin,
  Navigation,
  RefreshCw,
  Send,
  Upload,
  ExternalLink,
} from "lucide-react";

import {
  addMaintenanceWorkNote,
  getMaintenanceIssue,
  getMaintenanceWorkNotes,
  updateMaintenanceIssueStatus,
  uploadMaintenanceCompletionPhotos,
  type WorkflowIssue,
  type WorkNote,
} from "@/services/issue-workflow.service";

import type {
  IssueMapItem,
  MapCoordinate,
} from "@/components/map/types";

import { isValidMapCoordinate } from "@/components/map/types";
import Link from "next/link";

// Existing Leaflet map component
const IssueMap = dynamic(
  () =>
    import("@/components/map/LeafletMap.client").then(
      (module) => module.IssueMapView
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[360px] items-center justify-center rounded-xl border border-gray-100 bg-gray-50">
        <div className="text-center">
          <RefreshCw
            size={25}
            className="mx-auto animate-spin text-[#0F766E]"
          />
          <p className="mt-3 text-sm text-gray-500">
            Loading map...
          </p>
        </div>
      </div>
    ),
  }
);

const formatLabel = (value: string) =>
  value.replace(/_/g, " ").replace(/\b\w/g, (letter) =>
    letter.toUpperCase()
  );

const formatDate = (value: string) =>
  new Date(value).toLocaleString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

function MaintenanceTaskDetailsContent() {
  const params = useParams<{ id: string }>();
  const router = useRouter();

  const issueId = params.id;

  const [issue, setIssue] = useState<WorkflowIssue | null>(null);
  const [notes, setNotes] = useState<WorkNote[]>([]);
  const [note, setNote] = useState("");
  const [files, setFiles] = useState<File[]>([]);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Load task details
  const loadTask = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const [issueResponse, notesResponse] = await Promise.all([
        getMaintenanceIssue(issueId),
        getMaintenanceWorkNotes(issueId),
      ]);

      setIssue(issueResponse.data);
      setNotes(notesResponse.data);
    } catch (loadError) {
      setError(
        loadError instanceof Error
          ? loadError.message
          : "Unable to load this assigned task."
      );
    } finally {
      setLoading(false);
    }
  }, [issueId]);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      if (issueId) void loadTask();
    }, 0);

    return () => window.clearTimeout(timer);
  }, [issueId, loadTask]);

  // Handle task actions
  const runAction = async (
    action: () => Promise<unknown>,
    message: string
  ) => {
    try {
      setSaving(true);
      setError("");
      setSuccess("");

      await action();
      await loadTask();

      setSuccess(message);
      setNote("");
      setFiles([]);
    } catch (actionError) {
      setError(
        actionError instanceof Error
          ? actionError.message
          : "Unable to complete this task operation."
      );
    } finally {
      setSaving(false);
    }
  };

  // Handle completion photo selection
  const onFilesSelected = (selectedFiles: FileList | null) => {
    if (!selectedFiles) return;

    const selected = Array.from(selectedFiles);

    if (
      selected.length > 5 ||
      selected.some(
        (file) =>
          !["image/jpeg", "image/png", "image/webp"].includes(file.type) ||
          file.size <= 0 ||
          file.size > 5 * 1024 * 1024
      )
    ) {
      setError(
        "Choose up to 5 JPEG, PNG, or WEBP images, each no larger than 5 MB."
      );

      setFiles([]);
      return;
    }

    setError("");
    setFiles(selected);
  };

  // Loading state
  if (loading) {
    return (
      <div className="flex min-h-[65vh] items-center justify-center">
        <div className="text-center text-gray-500">
          <RefreshCw
            size={28}
            className="mx-auto animate-spin text-[#0F766E]"
          />

          <p className="mt-3 text-sm">
            Loading task details...
          </p>
        </div>
      </div>
    );
  }

  // Error state
  if (!issue) {
    return (
      <div className="mx-auto flex min-h-[65vh] max-w-lg flex-col items-center justify-center px-5 text-center">
        <AlertCircle size={34} className="text-red-500" />

        <h1 className="mt-4 text-xl font-bold text-gray-900">
          Unable to load task
        </h1>

        <p className="mt-2 text-sm text-gray-600">
          {error || "This task is not assigned to your account."}
        </p>

        <button
          onClick={() => void loadTask()}
          className="mt-5 rounded-lg bg-[#0F766E] px-4 py-2 text-sm font-semibold text-white"
        >
          Try again
        </button>
      </div>
    );
  }

  const active =
    issue.status === "assigned" ||
    issue.status === "in_progress";

  // Validate actual issue coordinates
  const issueCoordinate: MapCoordinate | null =
    issue.latitude !== null && issue.longitude !== null
      ? {
          latitude: issue.latitude,
          longitude: issue.longitude,
        }
      : null;

  const hasValidCoordinates =
    isValidMapCoordinate(issueCoordinate);

  // Build map marker from actual issue data
  const mapIssues: IssueMapItem[] =
    hasValidCoordinates && issueCoordinate
      ? [
          {
            id: issue.id,
            title: issue.title,
            category: formatLabel(issue.category),
            status: formatLabel(issue.status),
            locationAddress: issue.location_address,
          coordinate: issueCoordinate,
          },
        ]
      : [];

  return (
    <main className="min-h-screen bg-[#F5FAF9] p-4 sm:p-6 lg:p-8">
      <div className="container mx-auto space-y-6">

        {/* Back Button */}
        <button
          onClick={() =>
            router.push("/dashboard/maintenance-staff")
          }
          className="inline-flex items-center gap-2 text-sm font-semibold text-gray-600 hover:text-[#0F766E]"
        >
          <ArrowLeft size={17} />
          Back to assigned tasks
        </button>

        {/* Header */}
        <header className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-7">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <p className="text-xs font-medium text-gray-400">
                Task ID: {issue.id}
              </p>

              <h1 className="mt-2 text-2xl font-bold text-gray-900 sm:text-3xl">
                {issue.title}
              </h1>

              <p className="mt-2 text-sm text-gray-500">
                {formatLabel(issue.category)}
              </p>
            </div>

            <span className="w-fit rounded-full bg-teal-50 px-3 py-1.5 text-sm font-semibold text-[#0F766E]">
              {formatLabel(issue.status)}
            </span>
          </div>
        </header>

        {/* API Feedback */}
        {error && (
          <div className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            <AlertCircle size={18} className="mt-0.5 shrink-0" />
            {error}
          </div>
        )}

        {success && (
          <p className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-700">
            {success}
          </p>
        )}

        <div className="grid gap-6 lg:grid-cols-[minmax(0,1.3fr)_minmax(300px,1fr)]">

          {/* LEFT COLUMN */}
          <div className="space-y-6">

            {/* Issue Details */}
            <section className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
              <h2 className="font-bold text-gray-900">
                Issue details
              </h2>

              <p className="mt-3 whitespace-pre-wrap text-sm leading-7 text-gray-600">
                {issue.description || "No description provided."}
              </p>

              <p className="mt-4 flex items-start gap-2 text-sm text-gray-600">
                <MapPin
                  size={17}
                  className="mt-0.5 shrink-0 text-[#0F766E]"
                />

                {issue.location_address || "No address provided"}
              </p>

              {issue.image_url && (
                <a
                  href={issue.image_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 block"
                >
                  <img
                    src={issue.image_url}
                    alt={`Issue evidence for ${issue.title}`}
                    className="max-h-96 w-full rounded-xl object-cover"
                  />
                </a>
              )}
            </section>

            {/* Issue Location & Map */}
            <section className="overflow-hidden rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">

              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="font-bold text-gray-900">
                    Issue Location
                  </h2>

                  <p className="mt-1 text-sm text-gray-500">
                    View the exact location of this maintenance task.
                  </p>
                </div>

                {hasValidCoordinates && (
                  <span className="rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700">
                    GPS Available
                  </span>
                )}
              </div>

              {/* Address */}
              <div className="mt-5 flex items-start gap-3">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-[#0F766E]">
                  <MapPin size={19} />
                </div>

                <div className="min-w-0">
                  <p className="text-xs font-medium text-gray-400">
                    LOCATION ADDRESS
                  </p>

                  <p className="mt-1 text-sm font-semibold leading-6 text-gray-800">
                    {issue.location_address || "Address unavailable"}
                  </p>
                </div>
              </div>

              {/* GPS Coordinates */}
              {hasValidCoordinates && issueCoordinate && (
                <div className="mt-4 grid grid-cols-2 gap-3">
                  <div className="rounded-xl bg-gray-50 p-3">
                    <p className="text-xs text-gray-400">
                      Latitude
                    </p>

                    <p className="mt-1 break-all text-sm font-semibold text-gray-800">
                      {issueCoordinate.latitude.toFixed(6)}
                    </p>
                  </div>

                  <div className="rounded-xl bg-gray-50 p-3">
                    <p className="text-xs text-gray-400">
                      Longitude
                    </p>

                    <p className="mt-1 break-all text-sm font-semibold text-gray-800">
                      {issueCoordinate.longitude.toFixed(6)}
                    </p>
                  </div>
                </div>
              )}

              {/* Interactive Map */}
              {hasValidCoordinates && issueCoordinate ? (
                <>
                  <div className="mt-5 overflow-hidden rounded-xl border border-gray-100">
                    <IssueMap
                      issues={mapIssues}
                      center={issueCoordinate}
                      zoom={15}
                      className="h-[300px] sm:h-[360px]"
                    />
                  </div>

                  {/* Map Actions */}
                  <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">

                    <Link
                      href={`https://www.google.com/maps/search/?api=1&query=${issueCoordinate.latitude},${issueCoordinate.longitude}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0F766E] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#115E59]"
                    >
                      <MapPin size={17} />
                      Open in Google Maps
                      <ExternalLink size={14} />
                    </Link>

                    <Link
                      href={`https://www.google.com/maps/dir/?api=1&destination=${issueCoordinate.latitude},${issueCoordinate.longitude}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm font-semibold text-gray-700 transition hover:bg-gray-50"
                    >
                      <Navigation size={17} />
                      Get Directions
                      <ExternalLink size={14} />
                    </Link>

                  </div>
                </>
              ) : (
                /* No GPS Coordinates */
                <div className="mt-5 flex min-h-48 flex-col items-center justify-center rounded-xl border border-dashed border-gray-200 bg-gray-50 px-5 text-center">
                  <div className="flex size-12 items-center justify-center rounded-full bg-gray-100 text-gray-400">
                    <MapPin size={23} />
                  </div>

                  <h3 className="mt-3 text-sm font-semibold text-gray-700">
                    Map location unavailable
                  </h3>

                  <p className="mt-1 max-w-sm text-xs leading-5 text-gray-500">
                    GPS coordinates were not provided for this issue.
                    Please use the available address information.
                  </p>
                </div>
              )}

              <p className="mt-3 text-xs text-gray-400">
                Map data © OpenStreetMap contributors.
              </p>
            </section>

            {/* Work Notes */}
            <section className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
              <h2 className="font-bold text-gray-900">
                Work notes
              </h2>

              {notes.length ? (
                <ul className="mt-4 space-y-3">
                  {notes.map((item) => (
                    <li
                      key={item.id}
                      className="rounded-xl bg-gray-50 p-4"
                    >
                      <p className="whitespace-pre-wrap text-sm text-gray-700">
                        {item.note}
                      </p>

                      <p className="mt-2 text-xs text-gray-400">
                        {formatDate(item.created_at)}
                      </p>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-3 text-sm text-gray-500">
                  No maintenance notes have been added.
                </p>
              )}

              {active && (
                <div className="mt-4 border-t border-gray-100 pt-4">
                  <label
                    htmlFor="work-note"
                    className="text-sm font-semibold text-gray-700"
                  >
                    Add a progress note
                  </label>

                  <textarea
                    id="work-note"
                    value={note}
                    onChange={(event) =>
                      setNote(event.target.value)
                    }
                    maxLength={4000}
                    rows={4}
                    placeholder="Describe the work performed or progress made."
                    className="mt-2 w-full rounded-xl border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-[#0F766E]"
                  />

                  <button
                    disabled={saving || !note.trim()}
                    onClick={() =>
                      void runAction(
                        () =>
                          addMaintenanceWorkNote(
                            issue.id,
                            note.trim()
                          ),
                        "Progress note added."
                      )
                    }
                    className="mt-2 inline-flex items-center gap-2 rounded-lg bg-[#0F766E] px-4 py-2.5 text-sm font-semibold text-white disabled:opacity-50"
                  >
                    <Send size={15} />
                    Save note
                  </button>
                </div>
              )}
            </section>
          </div>

          {/* RIGHT COLUMN */}
          <aside className="space-y-6">

            {/* Task Actions */}
            <section className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
              <h2 className="font-bold text-gray-900">
                Task actions
              </h2>

              <p className="mt-2 text-sm text-gray-500">
                Update status after performing the work and attach completion
                evidence.
              </p>

              <div className="mt-4 flex flex-col gap-2">
                {issue.status === "assigned" && (
                  <button
                    disabled={saving}
                    onClick={() =>
                      void runAction(
                        () =>
                          updateMaintenanceIssueStatus(
                            issue.id,
                            "in_progress"
                          ),
                        "Task moved to in progress."
                      )
                    }
                    className="rounded-lg bg-[#0F766E] px-4 py-2.5 text-sm font-semibold text-white disabled:opacity-50"
                  >
                    Start work
                  </button>
                )}

                {issue.status === "in_progress" && (
                  <button
                    disabled={saving}
                    onClick={() =>
                      void runAction(
                        () =>
                          updateMaintenanceIssueStatus(
                            issue.id,
                            "resolved"
                          ),
                        "Task marked as resolved."
                      )
                    }
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white disabled:opacity-50"
                  >
                    <CheckCircle2 size={16} />
                    Mark resolved
                  </button>
                )}

                {!active && (
                  <p className="rounded-lg bg-gray-50 p-3 text-sm text-gray-500">
                    This task no longer accepts workflow updates.
                  </p>
                )}
              </div>
            </section>

            {/* Completion Photos */}
            <section className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
              <h2 className="font-bold text-gray-900">
                Completion photos
              </h2>

              <p className="mt-2 text-sm text-gray-500">
                JPEG, PNG, or WEBP, up to 5 MB each (maximum 5 photos).
              </p>

              {issue.completion_photos?.length ? (
                <div className="mt-4 grid grid-cols-2 gap-3">
                  {issue.completion_photos.map((photo) => (
                    <a
                      key={photo.id}
                      href={photo.image_url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <img
                        src={photo.image_url}
                        alt="Uploaded completion evidence"
                        className="aspect-square w-full rounded-lg object-cover"
                      />
                    </a>
                  ))}
                </div>
              ) : (
                <div className="mt-4 flex min-h-24 flex-col items-center justify-center rounded-xl border border-dashed border-gray-200 text-sm text-gray-400">
                  <ImageIcon size={22} />
                  <span className="mt-1">
                    No completion photos uploaded
                  </span>
                </div>
              )}

              {active && (
                <div className="mt-4">
                  <input
                    id="completion-photos"
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    multiple
                    onChange={(event) =>
                      onFilesSelected(event.target.files)
                    }
                    className="block w-full text-sm text-gray-500 file:mr-3 file:rounded-lg file:border-0 file:bg-teal-50 file:px-3 file:py-2 file:font-semibold file:text-[#0F766E]"
                  />

                  {files.length > 0 && (
                    <p className="mt-2 text-xs text-gray-500">
                      {files.length} photo(s) selected
                    </p>
                  )}

                  <button
                    disabled={saving || files.length === 0}
                    onClick={() =>
                      void runAction(
                        () =>
                          uploadMaintenanceCompletionPhotos(
                            issue.id,
                            files
                          ),
                        "Completion photos uploaded."
                      )
                    }
                    className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-lg border border-gray-200 px-4 py-2.5 text-sm font-semibold text-gray-700 disabled:opacity-50"
                  >
                    <Upload size={16} />
                    Upload photos
                  </button>
                </div>
              )}
            </section>

            {/* Status History */}
            {issue.status_history && (
              <section className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
                <h2 className="font-bold text-gray-900">
                  Status history
                </h2>

                {issue.status_history.length ? (
                  <ol className="mt-4 space-y-4">
                    {issue.status_history.map((event) => (
                      <li
                        key={event.id}
                        className="border-l-2 border-teal-100 pl-4"
                      >
                        <p className="text-sm font-semibold text-gray-800">
                          {formatLabel(event.new_status)}
                        </p>

                        <p className="mt-1 text-xs text-gray-400">
                          {formatDate(event.created_at)}
                        </p>
                      </li>
                    ))}
                  </ol>
                ) : (
                  <p className="mt-3 text-sm text-gray-500">
                    No status history recorded.
                  </p>
                )}
              </section>
            )}
          </aside>
        </div>
      </div>
    </main>
  );
}

export default function MaintenanceTaskDetailsPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-[65vh] items-center justify-center text-sm text-gray-500">
          Loading task details...
        </div>
      }
    >
      <MaintenanceTaskDetailsContent />
    </Suspense>
  );
}
