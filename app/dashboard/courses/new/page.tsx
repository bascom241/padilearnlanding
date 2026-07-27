"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createCourse } from "@/lib/courseService";
import { getApiErrorMessage } from "@/lib/getApiErrorMessage";
import { FormField, FormTextarea, FormSelect, SubmitButton, ErrorText } from "@/app/components/FormField";

export default function NewCoursePage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    thumbnail: "",
    category: "",
    level: "beginner",
    price: 0,
  });
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError("");
    setIsLoading(true);
    try {
      const course = await createCourse(formData);
      router.push(`/dashboard/courses/${course._id}`);
    } catch (err) {
      setError(getApiErrorMessage(err));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-lg rounded-2xl border border-brand-border bg-white p-8">
      <h1 className="text-xl font-bold text-brand-ink">New course</h1>
      <p className="mt-1 text-sm text-brand-muted">
        Starts as a draft — add modules and lessons, then submit it for review.
      </p>

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <FormField
          id="title"
          label="Title"
          required
          minLength={3}
          value={formData.title}
          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
        />
        <FormTextarea
          id="description"
          label="Description"
          required
          minLength={10}
          rows={4}
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
        />
        <FormField
          id="thumbnail"
          label="Thumbnail URL"
          type="url"
          required
          placeholder="https://…"
          value={formData.thumbnail}
          onChange={(e) => setFormData({ ...formData, thumbnail: e.target.value })}
        />
        <FormField
          id="category"
          label="Category"
          required
          placeholder="e.g. Tech Architecture"
          value={formData.category}
          onChange={(e) => setFormData({ ...formData, category: e.target.value })}
        />
        <FormSelect
          id="level"
          label="Level"
          value={formData.level}
          onChange={(e) => setFormData({ ...formData, level: e.target.value })}
        >
          <option value="beginner">Beginner</option>
          <option value="intermediate">Intermediate</option>
          <option value="advanced">Advanced</option>
        </FormSelect>
        <FormField
          id="price"
          label="Price (₦, 0 for free)"
          type="number"
          min={0}
          required
          value={formData.price}
          onChange={(e) => setFormData({ ...formData, price: Number(e.target.value) })}
        />
        <ErrorText>{error}</ErrorText>
        <SubmitButton type="submit" isLoading={isLoading}>
          Create course
        </SubmitButton>
      </form>
    </div>
  );
}
