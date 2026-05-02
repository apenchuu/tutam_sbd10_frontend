"use client";

import Link from "next/link";
import { useEffect, useState, type ReactNode } from "react";
import { useParams, useRouter } from "next/navigation";
import { ArrowLeft, BookOpen, Calendar, Edit2, Layers, Star, Tag, Trash2, User } from "lucide-react";
import { deleteMovie, getMovieById, type Movie } from "../../../components/movieApi";

function StarRating({ rating }: { rating?: number }) {
  return (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          size={20}
          className={i <= (rating || 0) ? "fill-amber-400 text-amber-400" : "text-white/15"}
        />
      ))}
    </div>
  );
}

function MetaRow({ icon, label, value }: { icon: ReactNode; label: string; value: string }) {
  return (
    <div className="flex items-start gap-3 border-b border-border-subtle py-3.5 last:border-b-0">
      <div className="mt-0.5 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-accent-electric/15 text-accent-electric">
        {icon}
      </div>
      <div>
        <p className="mb-0.5 text-[10px] font-semibold uppercase tracking-[0.08em] text-text-muted">{label}</p>
        <p className="text-sm font-medium text-text-primary">{value}</p>
      </div>
    </div>
  );
}

export default function ReviewDetailPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const [movie, setMovie] = useState<Movie | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    async function load() {
      try {
        setLoading(true);
        setError("");
        const data = await getMovieById(params.id);
        if (active) setMovie(data);
      } catch (err) {
        if (active) setError(err instanceof Error ? err.message : "Gagal memuat data");
      } finally {
        if (active) setLoading(false);
      }
    }
    load();
    return () => {
      active = false;
    };
  }, [params.id]);

  const handleDelete = async () => {
    if (!movie) return;
    if (!window.confirm("Delete this review?")) return;
    await deleteMovie(movie._id);
    router.push("/");
  };

  if (loading) {
    return <div className="min-h-screen bg-bg-primary px-8 py-16 text-center text-text-muted">Loading review...</div>;
  }

  if (error || !movie) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-bg-primary px-8 text-center">
        <BookOpen size={40} className="text-text-muted/40" />
        <p className="font-playfair text-lg font-semibold text-text-primary">Review not found</p>
        <p className="text-sm text-text-muted">{error || "The selected review does not exist."}</p>
        <Link href="/">
          <button className="flex items-center gap-2 rounded-full bg-accent-electric px-5 py-2.5 text-sm font-semibold text-white">
            <ArrowLeft size={15} />
            Go back
          </button>
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-bg-primary text-text-primary">
      <div className="fixed inset-0 pointer-events-none bg-[radial-gradient(ellipse_80%_50%_at_50%_-10%,rgba(47,47,228,0.1)_0%,transparent_65%)]" />

      <header className="sticky top-0 z-50 flex items-center justify-between border-b border-border-subtle bg-black/50 px-8 py-4 backdrop-blur-xl">
        <div className="flex items-center gap-4">
          <Link href="/">
            <button className="flex items-center gap-2 text-sm font-medium text-text-muted transition-colors hover:text-text-primary">
              <ArrowLeft size={16} />
              Back
            </button>
          </Link>
          <span className="text-[20px] text-border-subtle">|</span>
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent-electric">
              <BookOpen size={15} className="text-white" />
            </div>
            <span className="font-playfair text-2xl font-bold italic tracking-tight text-text-primary">Chu</span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Link href={`/review/${movie._id}/edit`}>
            <button className="flex items-center gap-2 rounded-full border border-accent-electric/35 px-4 py-2.5 text-sm font-semibold text-blue-300 transition-colors hover:bg-accent-electric/15 hover:text-white">
              <Edit2 size={14} />
              Edit
            </button>
          </Link>
          <button
            onClick={handleDelete}
            className="flex items-center gap-2 rounded-full border border-red-600/25 px-4 py-2.5 text-sm font-semibold text-red-300 transition-colors hover:bg-red-600/10"
          >
            <Trash2 size={14} />
            Delete
          </button>
        </div>
      </header>

      <main className="relative z-10 mx-auto max-w-5xl px-8 py-14">
        <div className="flex flex-col gap-12 lg:flex-row">
          <div className="flex-shrink-0">
            <div className="relative w-[280px] overflow-hidden rounded-2xl border border-border-subtle shadow-[0_32px_80px_rgba(0,0,0,0.7)]">
              <img
                src={movie.image_movie || "https://picsum.photos/seed/movie/300/450"}
                alt={movie.judul_movie}
                className="h-[400px] w-full object-cover"
              />
              <div className="absolute left-4 top-4 rounded-full bg-accent-electric px-3 py-1.5 text-[9.5px] font-bold uppercase tracking-[0.08em] text-white">
                {movie.kategori || "other"}
              </div>
            </div>
          </div>

          <div className="flex flex-1 flex-col">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.15em] text-accent-electric">Review</p>
            <h1 className="mb-2 font-playfair text-[clamp(28px,4vw,42px)] font-bold leading-tight tracking-tight text-text-primary">
              {movie.judul_movie}
            </h1>
            <p className="mb-6 text-base italic text-text-muted">by {movie.penulis_review || "Unknown"}</p>

            <div className="mb-8 flex items-center gap-3">
              <StarRating rating={movie.rating} />
              <span className="text-sm font-semibold text-amber-400">{movie.rating || 0}.0</span>
              <span className="text-sm text-text-muted">/ 5.0</span>
            </div>

            <div className="mb-8 overflow-hidden rounded-2xl border border-border-subtle bg-bg-secondary/45">
              <MetaRow icon={<Tag size={15} />} label="Genre" value={(movie.genre_movie || []).join(", ") || "-"} />
              <MetaRow icon={<Layers size={15} />} label="Category" value={movie.kategori || "other"} />
              <MetaRow icon={<User size={15} />} label="Author" value={movie.penulis_review || "Unknown"} />
              <MetaRow icon={<Calendar size={15} />} label="Reviewed On" value={movie.createdAt ? new Date(movie.createdAt).toLocaleString("id-ID") : "-"} />
            </div>

            <div className="rounded-2xl border border-border-subtle bg-bg-secondary/40 p-8">
              <h2 className="mb-5 font-playfair text-xl font-semibold tracking-tight text-text-primary">My Review</h2>
              <div className="space-y-4 text-base leading-8 text-text-muted">
                <p>{movie.deskripsi_review || "No review text provided."}</p>
              </div>

              <div className="mt-8 flex items-center gap-4 border-t border-border-subtle pt-6">
                <StarRating rating={movie.rating} />
                <p className="text-sm text-text-muted">
                  Rated <span className="font-semibold text-text-primary">{movie.rating || 0} out of 5</span> stars
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
