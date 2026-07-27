"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { getModule, createLesson, deleteLesson } from "@/lib/courseService";
import { getApiErrorMessage } from "@/lib/getApiErrorMessage";
import type { CourseModule, Lesson } from "@/lib/types";
import { FormField, FormTextarea, SubmitButton, ErrorText } from "@/app/components/FormField";
import { VideoUploader } from "@/app/components/VideoUploader";

const MAX_LESSONS_PER_MODULE = 5;

export default function ModuleDetailPage() {
  const { id, moduleId } = useParams<{ id: string; moduleId: string }>();

  const [module, setModule] = useState<(CourseModule & { lessons: Lesson[] }) | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [isAdding, setIsAdding] = useState(false);
  const [newLesson, setNewLesson] = useState({ title: "", description: "", isPreview: false });

  const load = async () => {
    const data = await getModule(moduleId);
    setModule(data);
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- initial data fetch on mount/param change
    load()
      .catch((err) => setError(getApiErrorMessage(err)))
      .finally(() => setIsLoading(false));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [moduleId]);

  const handleAddLesson = async (event: React.FormEvent) => {
    event.preventDefault();
    setIsAdding(true);
    setError("");
    try {
      await createLesson(moduleId, newLesson);
      setNewLesson({ title: "", description: "", isPreview: false });
      await load();
    } catch (err) {
      setError(getApiErrorMessage(err));
    } finally {
      setIsAdding(false);
    }
  };

  const handleDeleteLesson = async (lessonId: string) => {
    if (!confirm("Delete this lesson and its video?")) return;
    await deleteLesson(lessonId);
    await load();
  };

  if (isLoading) return <p className="text-sm text-brand-muted">Loading…</p>;
  if (!module) return <p className="text-sm text-red-600">Module not found.</p>;

  const canAddLesson = module.lessons.length < MAX_LESSONS_PER_MODULE;

  return (
    <div className="space-y-6">
      <Link href={`/dashboard/courses/${id}`} className="text-sm font-bold text-brand-muted hover:text-brand-ink">
        ← Back to course
      </Link>

      <div className="rounded-2xl border border-brand-border bg-white p-8">
        <h1 className="text-xl font-bold text-brand-ink">{module.title}</h1>
        <p className="mt-1 text-sm text-brand-muted">{module.description}</p>
      </div>

      <div className="rounded-2xl border border-brand-border bg-white p-8">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-brand-ink">Lessons</h2>
          <span className="text-xs text-brand-muted">{module.lessons.length}/{MAX_LESSONS_PER_MODULE}</span>
        </div>

        <div className="mt-4 space-y-3">
          {module.lessons.map((lesson, index) => (
            <div key={lesson._id} className="rounded-xl border border-brand-border p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-brand-ink">
                    {index + 1}. {lesson.title}
                    {lesson.isPreview && (
                      <span className="ml-2 rounded-full bg-green-50 px-2 py-0.5 text-xs font-bold text-green-700">
                        Preview
                      </span>
                    )}
                  </p>
                  <p className="mt-1 text-sm text-brand-muted">{lesson.description}</p>
                </div>
                <button
                  onClick={() => handleDeleteLesson(lesson._id)}
                  className="text-xs font-bold text-red-600 hover:underline"
                >
                  Delete
                </button>
              </div>
              <div className="mt-3">
                <VideoUploader
                  lessonId={lesson._id}
                  lessonTitle={lesson.title}
                  video={lesson.video}
                  onChange={load}
                />
              </div>
            </div>
          ))}
        </div>

        {canAddLesson ? (
          <form onSubmit={handleAddLesson} className="mt-6 space-y-3 border-t border-brand-border pt-6">
            <FormField
              id="lessonTitle"
              label="New lesson title"
              required
              minLength={3}
              value={newLesson.title}
              onChange={(e) => setNewLesson({ ...newLesson, title: e.target.value })}
            />
            <FormTextarea
              id="lessonDescription"
              label="Lesson description"
              required
              minLength={5}
              rows={2}
              value={newLesson.description}
              onChange={(e) => setNewLesson({ ...newLesson, description: e.target.value })}
            />
            <label className="flex items-center gap-2 text-sm text-brand-ink">
              <input
                type="checkbox"
                checked={newLesson.isPreview}
                onChange={(e) => setNewLesson({ ...newLesson, isPreview: e.target.checked })}
              />
              Free preview (visible without enrolling)
            </label>
            <ErrorText>{error}</ErrorText>
            <SubmitButton type="submit" isLoading={isAdding}>
              Add lesson
            </SubmitButton>
          </form>
        ) : (
          <p className="mt-6 border-t border-brand-border pt-6 text-sm text-brand-muted">
            This module already has the maximum of {MAX_LESSONS_PER_MODULE} lessons.
          </p>
        )}
      </div>
    </div>
  );
}
