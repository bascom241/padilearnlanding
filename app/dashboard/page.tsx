"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useAuth } from "@/lib/AuthContext";
import { getMyApplication } from "@/lib/instructorApplicationService";
import { listCourses, submitCourseForReview } from "@/lib/courseService";
import { getApiErrorMessage } from "@/lib/getApiErrorMessage";
import type { Course, InstructorApplication } from "@/lib/types";
import { StatusBadge } from "@/app/components/StatusBadge";

function StudentView() {
  const [application, setApplication] = useState<InstructorApplication | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    getMyApplication()
      .then(setApplication)
      .finally(() => setIsLoading(false));
  }, []);

  if (isLoading) return <p className="text-sm text-brand-muted">Loading…</p>;

  if (!application || application.status === "rejected") {
    return (
      <div className="rounded-2xl border border-brand-border bg-white p-8">
        <h2 className="text-lg font-bold text-brand-ink">Want to teach on Padilearn?</h2>
        <p className="mt-2 max-w-md text-sm text-brand-muted">
          Apply to become an instructor. Once approved, you can create courses — they go live
          after an admin reviews and approves them.
        </p>
        {application?.status === "rejected" && (
          <p className="mt-4 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">
            Your last application wasn&apos;t approved. You&apos;re welcome to apply again.
          </p>
        )}
        <Link
          href="/dashboard/apply-instructor"
          className="mt-6 inline-block rounded-full bg-brand-ink px-6 py-2.5 text-sm font-bold text-white hover:opacity-90"
        >
          Apply to become an instructor
        </Link>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-brand-border bg-white p-8">
      <h2 className="text-lg font-bold text-brand-ink">Your instructor application</h2>
      <p className="mt-2 text-sm text-brand-muted">
        Submitted {new Date(application.createdAt).toLocaleDateString()} — currently{" "}
        <StatusBadge status={application.status} /> review.
      </p>
    </div>
  );
}

function InstructorView() {
  const { profile } = useAuth();
  const [courses, setCourses] = useState<Course[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [submittingId, setSubmittingId] = useState<string | null>(null);

  const load = () => {
    if (!profile?.id) return;
    listCourses({ instructor: profile.id })
      .then(setCourses)
      .catch(() => {})
      .finally(() => setIsLoading(false));
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [profile?.id]);

  const handleSubmit = async (courseId: string) => {
    setSubmittingId(courseId);
    setError("");
    try {
      await submitCourseForReview(courseId);
      load();
    } catch (err) {
      setError(getApiErrorMessage(err));
    } finally {
      setSubmittingId(null);
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold text-brand-ink">My courses</h1>
        <Link
          href="/dashboard/courses/new"
          className="rounded-full bg-brand-ink px-5 py-2.5 text-sm font-bold text-white hover:opacity-90"
        >
          New course
        </Link>
      </div>

      {error && <p className="mt-4 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">{error}</p>}

      {isLoading ? (
        <p className="mt-6 text-sm text-brand-muted">Loading…</p>
      ) : courses.length === 0 ? (
        <p className="mt-6 text-sm text-brand-muted">You haven&apos;t created a course yet.</p>
      ) : (
        <div className="mt-6 space-y-3">
          {courses.map((course) => (
            <div
              key={course._id}
              className="flex items-center justify-between rounded-2xl border border-brand-border bg-white p-5"
            >
              <div>
                <Link href={`/dashboard/courses/${course._id}`} className="font-bold text-brand-ink hover:underline">
                  {course.title}
                </Link>
                <div className="mt-1 flex items-center gap-2">
                  <StatusBadge status={course.status} />
                  {course.status === "rejected" && course.rejectionReason && (
                    <span className="text-xs text-brand-muted">— {course.rejectionReason}</span>
                  )}
                </div>
              </div>

              {(course.status === "draft" || course.status === "rejected") && (
                <button
                  onClick={() => handleSubmit(course._id)}
                  disabled={submittingId === course._id}
                  className="rounded-full border border-brand-border px-4 py-2 text-xs font-bold text-brand-ink hover:border-brand-ink disabled:opacity-50"
                >
                  {submittingId === course._id ? "Submitting…" : "Submit for review"}
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default function DashboardPage() {
  const { profile } = useAuth();
  if (!profile) return null;

  if (profile.role === "admin") {
    return (
      <div className="rounded-2xl border border-brand-border bg-white p-8">
        <h2 className="text-lg font-bold text-brand-ink">Admin</h2>
        <p className="mt-2 text-sm text-brand-muted">
          Review pending instructor applications and course submissions.
        </p>
        <Link
          href="/dashboard/admin"
          className="mt-6 inline-block rounded-full bg-brand-ink px-6 py-2.5 text-sm font-bold text-white hover:opacity-90"
        >
          Go to review queue
        </Link>
      </div>
    );
  }

  if (profile.role === "instructor") {
    return <InstructorView />;
  }

  return <StudentView />;
}
