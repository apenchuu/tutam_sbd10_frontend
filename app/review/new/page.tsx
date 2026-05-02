"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, BookOpen } from "lucide-react";
import MovieForm from "../../../components/MovieForm";
import { createMovie } from "../../../components/movieApi";

export default function NewReviewPage() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-bg-primary text-text-primary">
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
            <span className="font-playfair text-2xl font-bold italic tracking-tight text-text-primary">
              Chu
            </span>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-8 py-14">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.15em] text-accent-electric">
          Create New
        </p>
        <h1 className="mb-10 font-playfair text-4xl font-bold tracking-tight text-text-primary md:text-5xl">
          Add new review
        </h1>

        <div className="rounded-2xl border border-border-subtle bg-black/20 p-6 shadow-lg backdrop-blur-sm md:p-8">
          <MovieForm
            submitLabel="Add Review"
            onCancel={() => router.push("/")}
            onSubmit={async (payload) => {
              await createMovie(payload);
              router.push("/");
              router.refresh();
            }}
          />
        </div>
      </main>
    </div>
  );
}
