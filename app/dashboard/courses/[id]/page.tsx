"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import {
  getCourse,
  updateCourse,
  deleteCourse,
  submitCourseForReview,
  createModule,
  listModules,
} from "@/lib/courseService";
import { getApiErrorMessage } from "@/lib/getApiErrorMessage";
import type { Course, CourseModule } from "@/lib/types";
import { StatusBadge } from "@/app/components/StatusBadge";
import { FormField, FormTextarea, SubmitButton, ErrorText } from "@/app/components/FormField";

export default function CourseDetailPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();

  const [course, setCourse] = useState<Course | null>(null);
  const [modules, setModules] = useState<CourseModule[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  const [newModule, setNewModule] = useState({ title: "", description: "" });
  const [isAddingModule, setIsAddingModule] = useState(false);

  const load = async () => {
    const [courseData, moduleData] = await Promise.all([getCourse(id), listModules(id)]);
    setCourse(courseData);
    setModules(moduleData);
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- initial data fetch on mount/param change
    load()
      .catch((err) => setError(getApiErrorMessage(err)))
      .finally(() => setIsLoading(false));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const handleSave = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!course) return;
    setIsSaving(true);
    setError("");
    try {
      const updated = await updateCourse(course._id, {
        title: course.title,
        description: course.description,
        thumbnail: course.thumbnail,
        category: course.category,
        level: course.level,
        price: course.price,
      });
      setCourse(updated);
    } catch (err) {
      setError(getApiErrorMessage(err));
    } finally {
      setIsSaving(false);
    }
  };

  const handleSubmitForReview = async () => {
    if (!course) return;
    setError("");
    try {
      const updated = await submitCourseForReview(course._id);
      setCourse(updated);
    } catch (err) {
      setError(getApiErrorMessage(err));
    }
  };

  const handleDelete = async () => {
    if (!course) return;
    if (!confirm("Delete this course and all its modules/lessons? This cannot be undone.")) return;
    await deleteCourse(course._id);
    router.push("/dashboard");
  };

  const handleAddModule = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!course) return;
    setIsAddingModule(true);
    setError("");
    try {
      await createModule(course._id, newModule);
      setNewModule({ title: "", description: "" });
      await load();
    } catch (err) {
      setError(getApiErrorMessage(err));
    } finally {
      setIsAddingModule(false);
    }
  };

  if (isLoading) return <p className="text-sm text-brand-muted">Loading…</p>;
  if (!course) return <p className="text-sm text-red-600">Course not found.</p>;

  const canEdit = course.status === "draft" || course.status === "rejected";

  return (
    <div className="space-y-8">
      <div className="rounded-2xl border border-brand-border bg-white p-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-brand-ink">{course.title}</h1>
            <div className="mt-2 flex items-center gap-2">
              <StatusBadge status={course.status} />
              {course.status === "rejected" && course.rejectionReason && (
                <span className="text-xs text-brand-muted">— {course.rejectionReason}</span>
              )}
            </div>
          </div>
          <div className="flex gap-2">
            {canEdit && (
              <button
                onClick={handleSubmitForReview}
                className="rounded-full bg-brand-ink px-5 py-2.5 text-sm font-bold text-white hover:opacity-90"
              >
                Submit for review
              </button>
            )}
            <button
              onClick={handleDelete}
              className="rounded-full border border-red-200 px-5 py-2.5 text-sm font-bold text-red-600 hover:bg-red-50"
            >
              Delete
            </button>
          </div>
        </div>

        <form onSubmit={handleSave} className="mt-6 space-y-4">
          <FormField
            id="title"
            label="Title"
            required
            disabled={!canEdit}
            value={course.title}
            onChange={(e) => setCourse({ ...course, title: e.target.value })}
          />
          <FormTextarea
            id="description"
            label="Description"
            required
            rows={4}
            disabled={!canEdit}
            value={course.description}
            onChange={(e) => setCourse({ ...course, description: e.target.value })}
          />
          <FormField
            id="thumbnail"
            label="Thumbnail URL"
            type="url"
            required
            disabled={!canEdit}
            value={course.thumbnail}
            onChange={(e) => setCourse({ ...course, thumbnail: e.target.value })}
          />
          <div className="grid grid-cols-2 gap-4">
            <FormField
              id="category"
              label="Category"
              required
              disabled={!canEdit}
              value={course.category}
              onChange={(e) => setCourse({ ...course, category: e.target.value })}
            />
            <FormField
              id="price"
              label="Price (₦)"
              type="number"
              min={0}
              required
              disabled={!canEdit}
              value={course.price}
              onChange={(e) => setCourse({ ...course, price: Number(e.target.value) })}
            />
          </div>
          <ErrorText>{error}</ErrorText>
          {canEdit && (
            <SubmitButton type="submit" isLoading={isSaving}>
              Save changes
            </SubmitButton>
          )}
        </form>
      </div>

      <div className="rounded-2xl border border-brand-border bg-white p-8">
        <h2 className="text-lg font-bold text-brand-ink">Modules</h2>
        <p className="mt-1 text-sm text-brand-muted">Each module can have up to 5 lessons.</p>

        <div className="mt-4 space-y-2">
          {modules.map((module) => (
            <Link
              key={module._id}
              href={`/dashboard/courses/${course._id}/modules/${module._id}`}
              className="flex items-center justify-between rounded-xl border border-brand-border px-4 py-3 hover:border-brand-ink"
            >
              <span className="font-medium text-brand-ink">{module.title}</span>
              <span className="text-xs text-brand-muted">{module.lessonCount} lessons</span>
            </Link>
          ))}
        </div>

        {canEdit && (
          <form onSubmit={handleAddModule} className="mt-6 space-y-3 border-t border-brand-border pt-6">
            <FormField
              id="moduleTitle"
              label="New module title"
              required
              minLength={3}
              value={newModule.title}
              onChange={(e) => setNewModule({ ...newModule, title: e.target.value })}
            />
            <FormTextarea
              id="moduleDescription"
              label="Module description"
              required
              minLength={5}
              rows={2}
              value={newModule.description}
              onChange={(e) => setNewModule({ ...newModule, description: e.target.value })}
            />
            <SubmitButton type="submit" isLoading={isAddingModule}>
              Add module
            </SubmitButton>
          </form>
        )}
      </div>
    </div>
  );
}
