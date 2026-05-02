"use client";

import { useMemo, useState, type ChangeEvent, type FormEvent } from "react";
import { Star } from "lucide-react";
import type { Movie } from "./movieApi";

type MovieFormValues = {
  judul_movie: string;
  deskripsi_review: string;
  penulis_review: string;
  rating: number;
  image_movie: string;
  genre_movie: string;
  kategori: string;
};

type Props = {
  initialMovie?: Partial<Movie>;
  onCancel: () => void;
  onSubmit: (payload: Omit<Movie, "_id" | "createdAt">) => Promise<void> | void;
  submitLabel: string;
};

const CATEGORY_OPTIONS = ["anime", "dracin", "drakor", "movies", "other"];

function StarPicker({ value, onChange }: { value: number; onChange: (n: number) => void }) {
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((i) => (
        <button key={i} type="button" onClick={() => onChange(i)} className="p-1">
          <Star
            size={22}
            className={i <= value ? "fill-amber-400 text-amber-400" : "text-text-muted/30"}
          />
        </button>
      ))}
    </div>
  );
}

export default function MovieForm({ initialMovie, onCancel, onSubmit, submitLabel }: Props) {
  const initialValues = useMemo<MovieFormValues>(
    () => ({
      judul_movie: initialMovie?.judul_movie || "",
      deskripsi_review: initialMovie?.deskripsi_review || "",
      penulis_review: initialMovie?.penulis_review || "",
      rating: initialMovie?.rating ?? 0,
      image_movie: initialMovie?.image_movie || "",
      genre_movie: initialMovie?.genre_movie?.join(", ") || "",
      kategori: initialMovie?.kategori || "other",
    }),
    [initialMovie]
  );

  const [values, setValues] = useState<MovieFormValues>(initialValues);
  const set = (key: keyof MovieFormValues) => (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setValues((prev) => ({ ...prev, [key]: e.target.value }));

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const genres = values.genre_movie
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);

    await onSubmit({
      judul_movie: values.judul_movie.trim(),
      deskripsi_review: values.deskripsi_review.trim(),
      penulis_review: values.penulis_review.trim(),
      rating: Number(values.rating),
      image_movie: values.image_movie.trim(),
      genre_movie: genres,
      kategori: values.kategori,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label className="mb-2 block text-[10px] font-bold uppercase tracking-[0.18em] text-text-muted">
          Judul Movie *
        </label>
        <input
          value={values.judul_movie}
          onChange={set("judul_movie")}
          className="w-full rounded-xl border border-border-subtle bg-bg-secondary px-4 py-3 text-sm text-text-primary outline-none placeholder:text-text-muted/60 focus:border-accent-electric"
          placeholder="Contoh: Tensura"
          required
        />
      </div>

      <div>
        <label className="mb-2 block text-[10px] font-bold uppercase tracking-[0.18em] text-text-muted">
          Deskripsi Review
        </label>
        <textarea
          value={values.deskripsi_review}
          onChange={set("deskripsi_review")}
          className="min-h-28 w-full rounded-xl border border-border-subtle bg-bg-secondary px-4 py-3 text-sm text-text-primary outline-none placeholder:text-text-muted/60 focus:border-accent-electric"
          placeholder="Isi review singkat"
        />
      </div>

      <div>
        <label className="mb-2 block text-[10px] font-bold uppercase tracking-[0.18em] text-text-muted">
          Penulis Review
        </label>
        <input
          value={values.penulis_review}
          onChange={set("penulis_review")}
          className="w-full rounded-xl border border-border-subtle bg-bg-secondary px-4 py-3 text-sm text-text-primary outline-none placeholder:text-text-muted/60 focus:border-accent-electric"
          placeholder="Nama penulis review"
        />
      </div>

      <div>
        <label className="mb-2 block text-[10px] font-bold uppercase tracking-[0.18em] text-text-muted">
          Rating Bintang
        </label>
        <StarPicker value={Number(values.rating)} onChange={(rating) => setValues((prev) => ({ ...prev, rating }))} />
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <label className="mb-2 block text-[10px] font-bold uppercase tracking-[0.18em] text-text-muted">
            Image Movie (URL)
          </label>
          <input
            value={values.image_movie}
            onChange={set("image_movie")}
            className="w-full rounded-xl border border-border-subtle bg-bg-secondary px-4 py-3 text-sm text-text-primary outline-none placeholder:text-text-muted/60 focus:border-accent-electric"
            placeholder="https://..."
          />
        </div>

        <div>
          <label className="mb-2 block text-[10px] font-bold uppercase tracking-[0.18em] text-text-muted">
            Kategori
          </label>
          <select
            value={values.kategori}
            onChange={set("kategori")}
            className="w-full rounded-xl border border-border-subtle bg-bg-secondary px-4 py-3 text-sm text-text-primary outline-none focus:border-accent-electric"
          >
            {CATEGORY_OPTIONS.map((option) => (
              <option key={option} value={option} className="bg-bg-secondary">
                {option}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label className="mb-2 block text-[10px] font-bold uppercase tracking-[0.18em] text-text-muted">
          Genre Movie
        </label>
        <input
          value={values.genre_movie}
          onChange={set("genre_movie")}
          className="w-full rounded-xl border border-border-subtle bg-bg-secondary px-4 py-3 text-sm text-text-primary outline-none placeholder:text-text-muted/60 focus:border-accent-electric"
          placeholder="Fantasy, Isekai, Shounen"
        />
      </div>

      <div className="flex justify-end gap-3 pt-2">
        <button
          type="button"
          onClick={onCancel}
          className="rounded-full border border-border-subtle px-5 py-2.5 text-sm font-semibold text-text-muted transition-colors hover:border-accent-electric hover:text-text-primary"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="rounded-full bg-accent-electric px-5 py-2.5 text-sm font-semibold text-white shadow-button-hover transition-shadow hover:shadow-lg"
        >
          {submitLabel}
        </button>
      </div>
    </form>
  );
}
