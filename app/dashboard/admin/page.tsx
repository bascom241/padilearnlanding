"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  listApplications,
  approveApplication,
  rejectApplication,
} from "@/lib/instructorApplicationService";
import { listCourses, approveCourse, rejectCourse } from "@/lib/courseService";
import { getApiErrorMessage } from "@/lib/getApiErrorMessage";
import type { Course, InstructorApplication } from "@/lib/types";

export default function AdminQueuePage() {
  const [applications, setApplications] = useState<InstructorApplication[]>([]);
  const [courses, setCourses] = useState<Course[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [busyId, setBusyId] = useState<string | null>(null);

  const load = async () => {
    const [apps, pendingCourses] = await Promise.all([
      listApplications("pending"),
      listCourses({ status: "pending" }),
    ]);
    setApplications(apps);
    setCourses(pendingCourses);
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- initial data fetch on mount
    load()
      .catch((err) => setError(getApiErrorMessage(err)))
      .finally(() => setIsLoading(false));
  }, []);

  const withBusy = async (id: string, action: () => Promise<unknown>) => {
    setBusyId(id);
    setError("");
    try {
      await action();
      await load();
    } catch (err) {
      setError(getApiErrorMessage(err));
    } finally {
      setBusyId(null);
    }
  };

  if (isLoading) return <p className="text-sm text-brand-muted">Loading…</p>;

  return (
    <div className="space-y-8">
      <div>
        <Link href="/dashboard" className="text-sm font-bold text-brand-muted hover:text-brand-ink">
          ← Back to dashboard
        </Link>
      </div>

      {error && <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">{error}</p>}

      <section className="rounded-2xl border border-brand-border bg-white p-8">
        <h2 className="text-lg font-bold text-brand-ink">Instructor applications</h2>
        {applications.length === 0 ? (
          <p className="mt-4 text-sm text-brand-muted">Nothing pending.</p>
        ) : (
          <div className="mt-4 space-y-3">
            {applications.map((application) => {
              const user = typeof application.user === "object" ? application.user : null;
              return (
                <div key={application._id} className="rounded-xl border border-brand-border p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-bold text-brand-ink">{user?.fullName ?? "Unknown"}</p>
                      <p className="text-xs text-brand-muted">{user?.email}</p>
                    </div>
                    <div className="flex gap-2">
                      <button
                        disabled={busyId === application._id}
                        onClick={() => withBusy(application._id, () => approveApplication(application._id))}
                        className="rounded-full bg-brand-ink px-4 py-2 text-xs font-bold text-white hover:opacity-90 disabled:opacity-50"
                      >
                        Approve
                      </button>
                      <button
                        disabled={busyId === application._id}
                        onClick={() => withBusy(application._id, () => rejectApplication(application._id))}
                        className="rounded-full border border-red-200 px-4 py-2 text-xs font-bold text-red-600 hover:bg-red-50 disabled:opacity-50"
                      >
                        Reject
                      </button>
                    </div>
                  </div>
                  <p className="mt-3 text-sm text-brand-muted">{application.motivation}</p>
                </div>
              );
            })}
          </div>
        )}
      </section>

      <section className="rounded-2xl border border-brand-border bg-white p-8">
        <h2 className="text-lg font-bold text-brand-ink">Courses awaiting review</h2>
        {courses.length === 0 ? (
          <p className="mt-4 text-sm text-brand-muted">Nothing pending.</p>
        ) : (
          <div className="mt-4 space-y-3">
            {courses.map((course) => {
              const instructor = typeof course.instructor === "object" ? course.instructor : null;
              return (
                <div key={course._id} className="rounded-xl border border-brand-border p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-bold text-brand-ink">{course.title}</p>
                      <p className="text-xs text-brand-muted">by {instructor?.fullName ?? "Unknown"}</p>
                    </div>
                    <div className="flex gap-2">
                      <button
                        disabled={busyId === course._id}
                        onClick={() => withBusy(course._id, () => approveCourse(course._id))}
                        className="rounded-full bg-brand-ink px-4 py-2 text-xs font-bold text-white hover:opacity-90 disabled:opacity-50"
                      >
                        Approve
                      </button>
                      <button
                        disabled={busyId === course._id}
                        onClick={() =>
                          withBusy(course._id, () => {
                            const reason = prompt("Reason for rejection (optional):") ?? undefined;
                            return rejectCourse(course._id, reason);
                          })
                        }
                        className="rounded-full border border-red-200 px-4 py-2 text-xs font-bold text-red-600 hover:bg-red-50 disabled:opacity-50"
                      >
                        Reject
                      </button>
                    </div>
                  </div>
                  <p className="mt-3 text-sm text-brand-muted">{course.description}</p>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
