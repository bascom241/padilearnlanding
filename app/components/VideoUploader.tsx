"use client";

import { useRef, useState } from "react";
import * as tus from "tus-js-client";
import { initiateVideoUpload, deleteLessonVideo } from "@/lib/courseService";
import { getApiErrorMessage } from "@/lib/getApiErrorMessage";
import type { LessonVideo } from "@/lib/types";

const statusLabel: Record<string, string> = {
  created: "Created",
  uploading: "Uploading…",
  processing: "Processing…",
  ready: "Ready",
  failed: "Failed",
};

export function VideoUploader({
  lessonId,
  lessonTitle,
  video,
  onChange,
}: {
  lessonId: string;
  lessonTitle: string;
  video: LessonVideo | null | undefined;
  onChange: () => void;
}) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [progress, setProgress] = useState<number | null>(null);
  const [error, setError] = useState("");

  const handleFileSelected = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    setError("");

    try {
      const { uploadCredentials } = await initiateVideoUpload(lessonId, lessonTitle);

      const upload = new tus.Upload(file, {
        endpoint: uploadCredentials.uploadEndpoint,
        retryDelays: [0, 3000, 5000],
        headers: {
          AuthorizationSignature: uploadCredentials.signature,
          AuthorizationExpire: String(uploadCredentials.expirationTime),
          VideoId: uploadCredentials.videoId,
          LibraryId: uploadCredentials.libraryId,
        },
        metadata: {
          filetype: file.type,
          title: lessonTitle,
        },
        onError: (err) => {
          setError(err.message);
          setProgress(null);
        },
        onProgress: (bytesUploaded, bytesTotal) => {
          setProgress(Math.round((bytesUploaded / bytesTotal) * 100));
        },
        onSuccess: () => {
          setProgress(null);
          onChange();
        },
      });

      setProgress(0);
      upload.start();
    } catch (err) {
      setError(getApiErrorMessage(err));
    }
  };

  const handleDelete = async () => {
    if (!confirm("Remove this lesson's video?")) return;
    await deleteLessonVideo(lessonId);
    onChange();
  };

  if (video) {
    return (
      <div className="flex items-center gap-3">
        <span className="text-xs font-bold text-brand-muted">
          Video: {statusLabel[video.status] ?? video.status}
        </span>
        <button onClick={handleDelete} className="text-xs font-bold text-red-600 hover:underline">
          Remove
        </button>
      </div>
    );
  }

  return (
    <div>
      <input
        ref={fileInputRef}
        type="file"
        accept="video/*"
        className="hidden"
        onChange={handleFileSelected}
      />
      {progress !== null ? (
        <span className="text-xs font-bold text-brand-muted">Uploading… {progress}%</span>
      ) : (
        <button
          onClick={() => fileInputRef.current?.click()}
          className="text-xs font-bold text-brand-ink hover:underline"
        >
          Upload video
        </button>
      )}
      {error && <p className="mt-1 text-xs text-red-600">{error}</p>}
    </div>
  );
}
