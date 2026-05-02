export type Movie = {
  _id: string;
  judul_movie: string;
  deskripsi_review?: string;
  penulis_review?: string;
  rating?: number;
  image_movie?: string;
  genre_movie?: string[];
  kategori?: string;
  createdAt?: string;
};

const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL || "https://tutam-sbd10-backend.vercel.app";

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...(init?.headers || {}),
    },
    cache: "no-store",
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || `Request failed: ${res.status}`);
  }

  return res.json();
}

export function getMovies(query?: Record<string, string | undefined>) {
  const params = new URLSearchParams();
  if (query) {
    Object.entries(query).forEach(([k, v]) => {
      if (v && v.trim()) params.set(k, v.trim());
    });
  }
  const suffix = params.toString() ? `?${params.toString()}` : "";
  return request<Movie[]>(`/movies${suffix}`);
}

export function getMovieById(id: string) {
  return request<Movie>(`/movies/${id}`);
}

export function createMovie(payload: Partial<Movie>) {
  return request<Movie>("/movies", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function updateMovie(id: string, payload: Partial<Movie>) {
  return request<Movie>(`/movies/${id}`, {
    method: "PUT",
    body: JSON.stringify(payload),
  });
}

export function deleteMovie(id: string) {
  return request<{ message: string; id: string }>(`/movies/${id}`, {
    method: "DELETE",
  });
}
