"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { ArrowLeft, BookOpen } from "lucide-react";
import MovieForm from "../../../../components/MovieForm";
import { getMovieById, updateMovie, type Movie } from "../../../../components/movieApi";

export default function EditReviewPage() {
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

  if (loading) {
    return <div className="min-h-screen bg-bg-primary px-8 py-16 text-center text-text-muted">Loading form...</div>;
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
      <header className="sticky top-0 z-50 flex items-center justify-between border-b border-border-subtle bg-black/50 px-8 py-4 backdrop-blur-xl">
        <div className="flex items-center gap-4">
          <Link href={`/review/${movie._id}`}>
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
      </header>

      <main className="mx-auto max-w-3xl px-8 py-14">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.15em] text-accent-electric">Edit Review</p>
        <h1 className="mb-10 font-playfair text-4xl font-bold tracking-tight text-text-primary md:text-5xl">
          Edit your review
        </h1>

        <div className="rounded-2xl border border-border-subtle bg-black/20 p-6 shadow-lg backdrop-blur-sm md:p-8">
          <MovieForm
            initialMovie={movie}
            submitLabel="Save Changes"
            onCancel={() => router.push(`/review/${movie._id}`)}
            onSubmit={async (payload) => {
              await updateMovie(movie._id, payload);
              router.push(`/review/${movie._id}`);
              router.refresh();
            }}
          />
        </div>
      </main>
    </div>
  );
}
