"use client";
import { useEffect, useRef, useState } from "react";
import {
  Search, Plus, Star, Edit2, Trash2,
  ChevronLeft, ChevronRight, X, Film,
} from "lucide-react";
import { deleteMovie, getMovies, createMovie, updateMovie, type Movie } from "../components/movieApi";

// ─── Styles ──────────────────────────────────────────────────────────────────
const S = `
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;0,700;1,300;1,400;1,600&family=Syne:wght@400;500;600;700;800&display=swap');
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
.fr{min-height:100vh;background:#EFE3CA;color:#170C79;font-family:'Syne',system-ui,sans-serif;-webkit-font-smoothing:antialiased}

.fr-nav{position:sticky;top:0;z-index:50;background:#EFE3CA;border-bottom:1px solid rgba(23,12,121,.1);display:flex;align-items:center;justify-content:space-between;padding:0 56px;height:68px}

.fr-logo{font-family:'Cormorant Garamond',Georgia,serif;font-size:28px;font-style:italic;font-weight:700;color:#170C79;letter-spacing:-.02em;display:flex;align-items:center;gap:10px}
.fr-logo-dot{width:9px;height:9px;border-radius:50%;background:#56B6C6;flex-shrink:0}

.fr-btn-primary{display:inline-flex;align-items:center;gap:7px;padding:11px 22px;background:#170C79;color:#EFE3CA;border:none;border-radius:2px;font-family:'Syne',sans-serif;font-size:11px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;cursor:pointer;transition:opacity .18s,transform .15s}
.fr-btn-primary:hover{opacity:.85;transform:translateY(-1px)}
.fr-btn-outline{display:inline-flex;align-items:center;gap:7px;padding:11px 22px;background:transparent;color:#170C79;border:1px solid rgba(23,12,121,.22);border-radius:2px;font-family:'Syne',sans-serif;font-size:11px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;cursor:pointer;transition:background .18s,border-color .18s}
.fr-btn-outline:hover{background:rgba(23,12,121,.06);border-color:rgba(23,12,121,.4)}
.fr-btn-danger{display:inline-flex;align-items:center;gap:7px;padding:11px 22px;background:transparent;color:#b83232;border:1px solid rgba(184,50,50,.25);border-radius:2px;font-family:'Syne',sans-serif;font-size:11px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;cursor:pointer;transition:background .18s}
.fr-btn-danger:hover{background:rgba(184,50,50,.06)}
.fr-btn-icon{width:40px;height:40px;background:transparent;border:1px solid rgba(23,12,121,.18);border-radius:2px;cursor:pointer;display:flex;align-items:center;justify-content:center;color:#170C79;transition:background .18s,border-color .18s,color .18s;flex-shrink:0}
.fr-btn-icon:hover{background:#170C79;color:#EFE3CA;border-color:#170C79}

.fr-hero{padding:64px 56px 48px}
.fr-eyebrow{font-size:10px;font-weight:700;letter-spacing:.22em;text-transform:uppercase;color:#56B6C6;margin-bottom:14px}
.fr-h1{font-family:'Cormorant Garamond',Georgia,serif;font-size:clamp(52px,7vw,88px);font-weight:300;line-height:.92;color:#170C79;letter-spacing:-.02em;margin-bottom:10px}
.fr-h1 em{font-style:italic;font-weight:700}
.fr-sub{font-size:12px;color:rgba(23,12,121,.45);margin-bottom:40px;font-weight:500;letter-spacing:.03em}

.fr-search-wrap{position:relative;width:100%}
.fr-search{width:100%;padding:20px 24px 20px 56px;border:1px solid rgba(23,12,121,.14);border-radius:2px;background:rgba(255,255,255,.5);color:#170C79;font-family:'Syne',sans-serif;font-size:14px;outline:none;transition:border-color .2s,background .2s,box-shadow .2s;letter-spacing:.01em}
.fr-search:focus{border-color:#56B6C6;background:rgba(255,255,255,.9);box-shadow:0 4px 28px rgba(86,182,198,.13)}
.fr-search::placeholder{color:rgba(23,12,121,.38);font-style:italic}
.fr-search-icon{position:absolute;left:18px;top:50%;transform:translateY(-50%);color:rgba(23,12,121,.38);pointer-events:none}

.fr-section{padding:0 56px 80px}
.fr-sec-head{display:flex;align-items:flex-end;justify-content:space-between;margin-bottom:28px}
.fr-sec-title{font-family:'Cormorant Garamond',Georgia,serif;font-size:28px;font-weight:600;color:#170C79}
.fr-sec-count{font-size:11px;color:rgba(23,12,121,.42);font-weight:500;margin-top:4px;letter-spacing:.04em}
.fr-arrows{display:flex;gap:8px}

.fr-strip{display:flex;overflow-x:scroll;scroll-snap-type:x mandatory;scrollbar-width:none;-ms-overflow-style:none;gap:20px;padding-bottom:12px}
.fr-strip::-webkit-scrollbar{display:none}
.fr-slot{flex:0 0 calc(25% - 15px);scroll-snap-align:start;min-width:0}
@media(max-width:1024px){.fr-slot{flex:0 0 calc(33.333% - 14px)}}
@media(max-width:768px){.fr-slot{flex:0 0 calc(50% - 10px)}}
@media(max-width:500px){.fr-slot{flex:0 0 100%}}

.fr-card{background:#F5EDD8;border:1px solid rgba(23,12,121,.1);border-radius:2px;overflow:hidden;cursor:pointer;transition:transform .28s ease,box-shadow .28s ease}
.fr-card:hover{transform:translateY(-5px);box-shadow:0 20px 48px rgba(23,12,121,.13)}
.fr-card-img-wrap{position:relative;overflow:hidden;aspect-ratio:2/3}
.fr-card-img{width:100%;height:100%;object-fit:cover;display:block;transition:transform .5s ease}
.fr-card:hover .fr-card-img{transform:scale(1.04)}
.fr-card-overlay{position:absolute;inset:0;background:linear-gradient(to bottom,transparent 45%,rgba(23,12,121,.88) 100%)}
.fr-card-genre{position:absolute;top:12px;left:12px;font-size:9px;font-weight:700;text-transform:uppercase;letter-spacing:.14em;padding:4px 10px;background:#EFE3CA;color:#170C79;border-radius:1px}
.fr-card-actions-wrap{position:absolute;bottom:12px;left:12px;right:12px}
.fr-card-acts{display:flex;gap:6px;opacity:0;transition:opacity .22s ease}
.fr-card:hover .fr-card-acts{opacity:1}
.fr-card-act{flex:1;padding:8px 0;background:transparent;border:1px solid rgba(239,227,202,.42);border-radius:1px;color:#EFE3CA;font-family:'Syne',sans-serif;font-size:9px;font-weight:700;text-transform:uppercase;letter-spacing:.1em;cursor:pointer;transition:background .16s;display:flex;align-items:center;justify-content:center;gap:4px}
.fr-card-act:hover{background:rgba(239,227,202,.16)}
.fr-card-act.del{border-color:rgba(255,110,110,.38);color:#ff9090}
.fr-card-act.del:hover{background:rgba(255,60,60,.1)}
.fr-card-body{padding:16px}
.fr-card-title{font-family:'Cormorant Garamond',Georgia,serif;font-size:19px;font-weight:600;line-height:1.15;color:#170C79;margin-bottom:4px}
.fr-card-dir{font-size:11px;color:rgba(23,12,121,.42);font-weight:500;margin-bottom:12px}
.fr-card-foot{display:flex;align-items:center;justify-content:space-between}
.fr-card-yr{font-size:11px;color:rgba(23,12,121,.42);font-weight:600;letter-spacing:.05em}

.fr-stars{display:flex;gap:2px;align-items:center}
.fr-star-btn{background:none;border:none;padding:1px;cursor:default;display:flex;line-height:1}
.fr-star-btn.interactive{cursor:pointer}

.fr-empty{display:flex;flex-direction:column;align-items:center;justify-content:center;padding:80px 20px;color:rgba(23,12,121,.38);text-align:center;flex:1;min-width:100%}
.fr-empty-title{font-family:'Cormorant Garamond',Georgia,serif;font-size:30px;font-weight:600;color:#170C79;margin:20px 0 8px}
.fr-empty-sub{font-size:12px;line-height:1.65}

.fr-modal-bg{position:fixed;inset:0;background:rgba(23,12,121,.52);backdrop-filter:blur(8px);z-index:999;display:flex;align-items:center;justify-content:center;padding:20px;animation:frFadeIn .2s ease}
@keyframes frFadeIn{from{opacity:0}to{opacity:1}}
@keyframes frSlideUp{from{opacity:0;transform:translateY(26px)}to{opacity:1;transform:translateY(0)}}

.fr-modal{background:#EFE3CA;border:1px solid rgba(23,12,121,.12);border-radius:2px;width:100%;max-height:90vh;overflow-y:auto;animation:frSlideUp .25s ease;scrollbar-width:thin;scrollbar-color:#8ACBD0 transparent}
.fr-modal.detail{max-width:860px}
.fr-modal.form{max-width:560px}

.fr-detail-grid{display:grid;grid-template-columns:280px 1fr}
@media(max-width:640px){.fr-detail-grid{grid-template-columns:1fr}}
.fr-detail-img{width:100%;height:100%;object-fit:cover;display:block;min-height:420px}
@media(max-width:640px){.fr-detail-img{min-height:260px;max-height:300px}}
.fr-detail-content{padding:40px;position:relative}
@media(max-width:640px){.fr-detail-content{padding:28px 24px}}
.fr-close-btn{position:absolute;top:18px;right:18px;width:34px;height:34px;background:transparent;border:1px solid rgba(23,12,121,.18);border-radius:2px;cursor:pointer;display:flex;align-items:center;justify-content:center;color:#170C79;transition:background .18s}
.fr-close-btn:hover{background:rgba(23,12,121,.07)}
.fr-detail-genre{font-size:9px;font-weight:700;letter-spacing:.2em;text-transform:uppercase;color:#56B6C6;margin-bottom:12px}
.fr-detail-title{font-family:'Cormorant Garamond',Georgia,serif;font-size:clamp(28px,4vw,42px);font-weight:600;line-height:1.05;color:#170C79;margin-bottom:8px;letter-spacing:-.01em}
.fr-detail-meta{font-size:11px;color:rgba(23,12,121,.42);font-weight:500;margin-bottom:18px;display:flex;align-items:center;gap:12px;flex-wrap:wrap}
.fr-sep{color:rgba(23,12,121,.2)}
.fr-divider{height:1px;background:rgba(23,12,121,.1);margin:24px 0}
.fr-detail-label{font-size:9px;font-weight:700;letter-spacing:.18em;text-transform:uppercase;color:rgba(23,12,121,.4);margin-bottom:8px}
.fr-detail-text{font-size:13px;line-height:1.82;color:#170C79;opacity:.82;font-weight:400}
.fr-detail-actions{display:flex;gap:10px;margin-top:30px;flex-wrap:wrap}

.fr-form-head{padding:32px 32px 0;position:relative}
.fr-form-title{font-family:'Cormorant Garamond',Georgia,serif;font-size:34px;font-weight:600;color:#170C79}
.fr-form-body{padding:26px 32px 0;display:flex;flex-direction:column;gap:18px}
.fr-form-row{display:grid;grid-template-columns:1fr 1fr;gap:14px}
@media(max-width:480px){.fr-form-row{grid-template-columns:1fr}}
.fr-form-group{display:flex;flex-direction:column;gap:6px}
.fr-form-label{font-size:9.5px;font-weight:700;letter-spacing:.15em;text-transform:uppercase;color:rgba(23,12,121,.4)}
.fr-input{width:100%;padding:12px 14px;border:1px solid rgba(23,12,121,.16);border-radius:2px;background:rgba(255,255,255,.5);color:#170C79;font-family:'Syne',sans-serif;font-size:13px;outline:none;transition:border-color .18s,background .18s}
.fr-input:focus{border-color:#56B6C6;background:rgba(255,255,255,.85)}
.fr-input::placeholder{color:rgba(23,12,121,.32)}
.fr-textarea{width:100%;padding:12px 14px;border:1px solid rgba(23,12,121,.16);border-radius:2px;background:rgba(255,255,255,.5);color:#170C79;font-family:'Syne',sans-serif;font-size:13px;outline:none;resize:vertical;min-height:88px;transition:border-color .18s,background .18s;line-height:1.65}
.fr-textarea:focus{border-color:#56B6C6;background:rgba(255,255,255,.85)}
.fr-textarea::placeholder{color:rgba(23,12,121,.32)}
.fr-form-footer{display:flex;gap:10px;justify-content:flex-end;padding:24px 32px 32px}

@media(max-width:600px){
  .fr-nav{padding:0 20px}
  .fr-hero{padding:40px 20px 32px}
  .fr-section{padding:0 20px 60px}
}
`;

// ─── StarRating ──────────────────────────────────────────────────────────────
function StarRating({ rating, onChange, size = 14 }: { rating?: number; onChange?: (r: number) => void; size?: number }) {
  const [hov, setHov] = useState(0);
  const inter = !!onChange;
  return (
    <div className="fr-stars">
      {[1,2,3,4,5].map(i => (
        <button
          key={i}
          className={`fr-star-btn${inter ? " interactive" : ""}`}
          onClick={inter ? () => onChange(i) : undefined}
          onMouseEnter={inter ? () => setHov(i) : undefined}
          onMouseLeave={inter ? () => setHov(0) : undefined}
          type="button"
        >
          <Star
            size={size}
            fill={(hov || (rating ?? 0)) >= i ? "#56B6C6" : "transparent"}
            color={(hov || (rating ?? 0)) >= i ? "#56B6C6" : "rgba(23,12,121,.2)"}
          />
        </button>
      ))}
    </div>
  );
}

// ─── FilmCard ────────────────────────────────────────────────────────────────
function FilmCard({ film, onView, onEdit, onDelete }: { film: any; onView: (f: any) => void; onEdit: (f: any) => void; onDelete: (id: string) => void }) {
  return (
    <div className="fr-slot">
      <div className="fr-card" onClick={() => onView(film)}>
        <div className="fr-card-img-wrap">
          <img src={film.image} alt={film.title} className="fr-card-img" />
          <div className="fr-card-overlay" />
          <div className="fr-card-genre">{film.genre}</div>
          <div className="fr-card-actions-wrap">
            <div className="fr-card-acts" onClick={e => e.stopPropagation()}>
              <button className="fr-card-act" onClick={() => onEdit(film)}>
                <Edit2 size={9} />Edit
              </button>
              <button className="fr-card-act del" onClick={() => onDelete(film.id)}>
                <Trash2 size={9} />Delete
              </button>
            </div>
          </div>
        </div>
        <div className="fr-card-body">
          <div className="fr-card-title">{film.title}</div>
          <div className="fr-card-dir">dir. {film.director}</div>
          <div className="fr-card-foot">
            <StarRating rating={film.rating} size={12} />
            <div className="fr-card-yr">{film.year}</div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── DetailModal ─────────────────────────────────────────────────────────────
function DetailModal({ film, onClose, onEdit, onDelete }: { film: any; onClose: () => void; onEdit: (f: any) => void; onDelete: (id: string) => void }) {
  const [confirmDel, setConfirmDel] = useState(false);
  return (
    <div className="fr-modal-bg" onClick={onClose}>
      <div className="fr-modal detail" onClick={e => e.stopPropagation()}>
        <div className="fr-detail-grid">
          <div style={{ background: "#1a1020" }}>
            <img src={film.image} alt={film.title} className="fr-detail-img" />
          </div>
          <div className="fr-detail-content">
            <button className="fr-close-btn" onClick={onClose}><X size={13} /></button>
            <div className="fr-detail-genre">{film.genre}&nbsp;·&nbsp;{film.category}</div>
            <h2 className="fr-detail-title">{film.title}</h2>
            <div className="fr-detail-meta">
              <span>dir. {film.director}</span>
              <span className="fr-sep">·</span>
              <span>{film.year}</span>
            </div>
            <StarRating rating={film.rating} size={17} />
            <div className="fr-divider" />
            <div style={{ marginBottom: 20 }}>
              <div className="fr-detail-label">Synopsis</div>
              <p className="fr-detail-text">{film.synopsis}</p>
            </div>
            <div>
              <div className="fr-detail-label">Review</div>
              <p className="fr-detail-text">{film.review}</p>
            </div>
            {confirmDel ? (
              <div style={{ display:"flex", alignItems:"center", gap:12, marginTop:28, flexWrap:"wrap" }}>
                <span style={{ fontSize:12, color:"rgba(23,12,121,.55)" }}>Remove this review?</span>
                <button className="fr-btn-danger" onClick={() => onDelete(film.id)}>Yes, delete</button>
                <button className="fr-btn-outline" onClick={() => setConfirmDel(false)}>Cancel</button>
              </div>
            ) : (
              <div className="fr-detail-actions">
                <button className="fr-btn-outline" onClick={() => onEdit(film)}>
                  <Edit2 size={11} />Edit Review
                </button>
                <button className="fr-btn-danger" onClick={() => setConfirmDel(true)}>
                  <Trash2 size={11} />Delete
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── FormModal ───────────────────────────────────────────────────────────────
function FormModal({ film, onClose, onSave }: { film: any; onClose: () => void; onSave: (f: any) => void }) {
  const isEdit = !!film;
  const [f, setF] = useState(
    film || { title:"", director:"", year:new Date().getFullYear(), genre:"", category:"", rating:0, image:"", review:"" }
  );
  const upd = (k: string) => (e: any) => setF((p: any) => ({ ...p, [k]: e.target.value }));
  const handleSave = async () => {
    if (!f.title.trim()) return;
    const img = f.image.trim() || `https://picsum.photos/seed/${encodeURIComponent(f.title)}/300/450`;
    await onSave({ ...f, image: img });
  };
  return (
    <div className="fr-modal-bg" onClick={onClose}>
      <div className="fr-modal form" onClick={e => e.stopPropagation()}>
        <div className="fr-form-head">
          <h2 className="fr-form-title">{isEdit ? "Edit Review" : "Add Film"}</h2>
          <button className="fr-close-btn" onClick={onClose}><X size={13} /></button>
        </div>
        <div className="fr-form-body">
          <div className="fr-form-group">
            <label className="fr-form-label">Film Title *</label>
            <input className="fr-input" placeholder="e.g. Oppenheimer" value={f.title} onChange={upd("title")} />
          </div>
          <div className="fr-form-row">
            <div className="fr-form-group">
              <label className="fr-form-label">Author <span style={{ fontSize: '10px', color: 'rgba(23,12,121,.5)', fontWeight: 400 }}>(reviewer)</span></label>
              <input className="fr-input" placeholder="e.g. Stephen King" value={f.director} onChange={upd("director")} />
            </div>
            <div className="fr-form-group">
              <label className="fr-form-label">Year</label>
              <input className="fr-input" type="number" placeholder="2024" value={f.year} onChange={upd("year")} />
            </div>
          </div>
          <div className="fr-form-row">
            <div className="fr-form-group">
              <label className="fr-form-label">Genre</label>
              <input className="fr-input" placeholder="e.g. Drama" value={f.genre} onChange={upd("genre")} />
            </div>
            <div className="fr-form-group">
              <label className="fr-form-label">Category</label>
              <input className="fr-input" placeholder="e.g. Drakor" value={f.category} onChange={upd("category")} />
            </div>
          </div>
          <div className="fr-form-group">
            <label className="fr-form-label">Rating</label>
            <div style={{ paddingTop: 4 }}>
              <StarRating rating={f.rating} onChange={r => setF((p: any) => ({ ...p, rating: r }))} size={22} />
            </div>
          </div>
          <div className="fr-form-group">
            <label className="fr-form-label">Poster Image URL (optional)</label>
            <input className="fr-input" placeholder="https://... (auto-generated if blank)" value={f.image} onChange={upd("image")} />
          </div>
          <div className="fr-form-group">
            <label className="fr-form-label">My Review</label>
            <textarea className="fr-textarea" placeholder="Your thoughts on the film…" value={f.review} onChange={upd("review")} />
          </div>
        </div>
        <div className="fr-form-footer">
          <button className="fr-btn-outline" onClick={onClose}>Cancel</button>
          <button className="fr-btn-primary" onClick={handleSave}>
            {isEdit ? "Save Changes" : "Add Film"}
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Main ────────────────────────────────────────────────────────────────────
export default function FilmReview() {
  const [allFilms, setAllFilms] = useState<any[]>([]);
  const [films, setFilms]   = useState<any[]>([]);
  const [search, setSearch] = useState("");
  const [modal, setModal]   = useState<string | null>(null); // 'detail' | 'form'
  const [selected, setSelected] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [searchMode, setSearchMode] = useState<'judul' | 'author' | 'rating'>('judul');
  const stripRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    async function load() {
      try {
        const data = await getMovies();
        const converted = data.map(m => ({
          id: m._id,
          title: m.judul_movie,
          director: m.penulis_review || "Unknown",
          year: m.createdAt ? new Date(m.createdAt).getFullYear() : new Date().getFullYear(),
          genre: m.genre_movie?.[0] || "Film",
          category: m.kategori || "other",
          rating: m.rating || 0,
          image: m.image_movie || `https://picsum.photos/seed/${encodeURIComponent(m.judul_movie)}/300/450`,
          synopsis: m.deskripsi_review || "No synopsis available",
          review: m.deskripsi_review || "No review available",
          _original: m
        }));
        setAllFilms(converted);
        setFilms(converted);
      } catch (err) {
        console.error("Failed to load films:", err);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  const filtered = films.filter(f => {
    if (!search.trim()) return true;
    if (searchMode === 'judul') return f.title.toLowerCase().includes(search.toLowerCase());
    if (searchMode === 'author') return f.director.toLowerCase().includes(search.toLowerCase());
    if (searchMode === 'rating') return f.rating === parseInt(search);
    return true;
  });

  // Group films by author
  const groupedByAuthor = Array.from(
    films.reduce((map, film) => {
      const key = film.director || 'Unknown';
      if (!map.has(key)) map.set(key, []);
      map.get(key)!.push(film);
      return map;
    }, new Map<string, typeof films>())
  ).sort((a: any, b: any) => b[1].length - a[1].length).slice(0, 5);

  // Group films by rating
  const groupedByRating = Array.from({ length: 5 }, (_, i) => ({
    rating: 5 - i,
    films: films.filter(f => f.rating === 5 - i)
  })).filter(g => g.films.length > 0);

  const scroll = (dir: string) => {
    const strip = stripRef.current;
    if (!strip) return;
    const slot = strip.querySelector(".fr-slot") as HTMLElement;
    const w = slot ? slot.offsetWidth + 20 : 280;
    strip.scrollBy({ left: dir === "left" ? -w : w, behavior: "smooth" });
  };

  const openDetail = (film: any) => { setSelected(film); setModal("detail"); };
  const openEdit   = (film: any) => { setSelected(film); setModal("form"); };
  const openAdd    = () => { setSelected(null); setModal("form"); };
  const closeModal = () => { setModal(null); setSelected(null); };

  const handleSave = async (data: any) => {
    if (data.id) {
      // Edit mode - convert back to backend format
      const payload = {
        judul_movie: data.title,
        penulis_review: data.director,
        genre_movie: data.genre ? [data.genre] : [],
        kategori: data.category,
        rating: data.rating,
        image_movie: data.image,
        deskripsi_review: data.review,
      };
      await updateMovie(data._original._id, payload);
      setAllFilms(prev => prev.map(f => f.id === data.id ? data : f));
      setFilms(prev => prev.map(f => f.id === data.id ? data : f));
    } else {
      // Add mode
      const payload = {
        judul_movie: data.title,
        penulis_review: data.director,
        genre_movie: data.genre ? [data.genre] : [],
        kategori: data.category,
        rating: data.rating,
        image_movie: data.image,
        deskripsi_review: data.review,
      };
      const created = await createMovie(payload);
      const converted = {
        id: created._id,
        title: created.judul_movie,
        director: created.penulis_review || "Unknown",
        year: created.createdAt ? new Date(created.createdAt).getFullYear() : new Date().getFullYear(),
        genre: created.genre_movie?.[0] || "Film",
        category: created.kategori || "other",
        rating: created.rating || 0,
        image: created.image_movie || `https://picsum.photos/seed/${encodeURIComponent(created.judul_movie)}/300/450`,
        synopsis: created.deskripsi_review || "No synopsis available",
        review: created.deskripsi_review || "No review available",
        _original: created
      };
      setAllFilms(prev => [...prev, converted]);
      setFilms(prev => [...prev, converted]);
    }
    closeModal();
  };

  const handleDelete = async (id: string) => {
    const film = allFilms.find(f => f.id === id);
    if (!film) return;
    if (!window.confirm("Remove this review?")) return;
    await deleteMovie(film._original._id);
    setAllFilms(prev => prev.filter(f => f.id !== id));
    setFilms(prev => prev.filter(f => f.id !== id));
    closeModal();
  };

  return (
    <div className="fr">
      <style>{S}</style>

      {/* ── Navbar ── */}
      <nav className="fr-nav">
        <div className="fr-logo">
          <span className="fr-logo-dot" />
          Chu.
        </div>
        <button className="fr-btn-primary" onClick={openAdd}>
          <Plus size={13} strokeWidth={2.5} />
          Add Film
        </button>
      </nav>

      {/* ── Hero + Search ── */}
      <div className="fr-hero">
        <p className="fr-eyebrow">Your Collection</p>
        <h1 className="fr-h1">
          Film<br /><em>Reviews.</em>
        </h1>
        <p className="fr-sub">{films.length} films in your archive</p>
        <div style={{ marginBottom: 20 }}>
          <div style={{ display: 'flex', gap: 10, marginBottom: 16 }}>
            <button
              onClick={() => { setSearchMode('judul'); setSearch(''); }}
              style={{
                padding: '10px 16px',
                border: searchMode === 'judul' ? '2px solid #170C79' : '1px solid rgba(23,12,121,.22)',
                background: searchMode === 'judul' ? '#170C79' : 'transparent',
                color: searchMode === 'judul' ? '#EFE3CA' : '#170C79',
                borderRadius: '2px',
                cursor: 'pointer',
                fontSize: '11px',
                fontWeight: 700,
                fontFamily: "'Syne'",
                letterSpacing: '.12em',
                textTransform: 'uppercase',
                transition: 'all .18s'
              }}
            >
              Judul
            </button>
            <button
              onClick={() => { setSearchMode('author'); setSearch(''); }}
              style={{
                padding: '10px 16px',
                border: searchMode === 'author' ? '2px solid #170C79' : '1px solid rgba(23,12,121,.22)',
                background: searchMode === 'author' ? '#170C79' : 'transparent',
                color: searchMode === 'author' ? '#EFE3CA' : '#170C79',
                borderRadius: '2px',
                cursor: 'pointer',
                fontSize: '11px',
                fontWeight: 700,
                fontFamily: "'Syne'",
                letterSpacing: '.12em',
                textTransform: 'uppercase',
                transition: 'all .18s'
              }}
            >
              Author
            </button>
            <button
              onClick={() => { setSearchMode('rating'); setSearch(''); }}
              style={{
                padding: '10px 16px',
                border: searchMode === 'rating' ? '2px solid #170C79' : '1px solid rgba(23,12,121,.22)',
                background: searchMode === 'rating' ? '#170C79' : 'transparent',
                color: searchMode === 'rating' ? '#EFE3CA' : '#170C79',
                borderRadius: '2px',
                cursor: 'pointer',
                fontSize: '11px',
                fontWeight: 700,
                fontFamily: "'Syne'",
                letterSpacing: '.12em',
                textTransform: 'uppercase',
                transition: 'all .18s'
              }}
            >
              Rating
            </button>
          </div>
        </div>
        <div className="fr-search-wrap">
          <Search size={16} className="fr-search-icon" />
          <input
            className="fr-search"
            type={searchMode === 'rating' ? 'number' : 'text'}
            min={searchMode === 'rating' ? '0' : undefined}
            max={searchMode === 'rating' ? '5' : undefined}
            placeholder={searchMode === 'judul' ? 'Search by film title…' : searchMode === 'author' ? 'Search by author name…' : 'Enter rating 0-5…'}
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
      </div>

      {/* ── Carousel Section ── */}
      <div className="fr-section">
        <div className="fr-sec-head">
          <div>
            <div className="fr-sec-title">
              {search ? `${searchMode === 'judul' ? 'Judul' : searchMode === 'author' ? 'Author' : 'Rating'}: "${search}"` : "Recent Reviews"}
            </div>
            <div className="fr-sec-count">
              {filtered.length} {filtered.length === 1 ? "entry" : "entries"}
            </div>
          </div>
          <div className="fr-arrows">
            <button className="fr-btn-icon" onClick={() => scroll("left")}>
              <ChevronLeft size={15} />
            </button>
            <button className="fr-btn-icon" onClick={() => scroll("right")}>
              <ChevronRight size={15} />
            </button>
          </div>
        </div>

        <div className="fr-strip" ref={stripRef}>
          {loading ? (
            <div className="fr-empty" style={{ minWidth: "100%" }}>
              <div style={{ fontSize: 14, color: "rgba(23,12,121,.55)" }}>Loading…</div>
            </div>
          ) : filtered.length > 0 ? (
            filtered.map(film => (
              <FilmCard
                key={film.id}
                film={film}
                onView={openDetail}
                onEdit={openEdit}
                onDelete={handleDelete}
              />
            ))
          ) : (
            <div className="fr-empty">
              <Film size={48} strokeWidth={1} style={{ opacity: .3 }} />
              <div className="fr-empty-title">No films found</div>
              <div className="fr-empty-sub">
                Try a different search term<br />
                or add a new film to your collection
              </div>
            </div>
          )}
        </div>
      </div>

      {/* ── By Author Section ── */}
      {!search && groupedByAuthor.length > 0 && (
        groupedByAuthor.map((item: any) => {
          const [author, authorFilms] = item;
          return (
          <div key={author} className="fr-section">
            <div className="fr-sec-head">
              <div>
                <div className="fr-sec-title">By {author}</div>
                <div className="fr-sec-count">
                  {authorFilms.length} {authorFilms.length === 1 ? "entry" : "entries"}
                </div>
              </div>
              <div className="fr-arrows">
                <button className="fr-btn-icon" onClick={() => document.getElementById(`author-${author}`)?.scrollBy({ left: -300, behavior: "smooth" })}>
                  <ChevronLeft size={15} />
                </button>
                <button className="fr-btn-icon" onClick={() => document.getElementById(`author-${author}`)?.scrollBy({ left: 300, behavior: "smooth" })}>
                  <ChevronRight size={15} />
                </button>
              </div>
            </div>
            <div id={`author-${author}`} className="fr-strip">
              {authorFilms.map((film: any) => (
                <FilmCard
                  key={film.id}
                  film={film}
                  onView={openDetail}
                  onEdit={openEdit}
                  onDelete={handleDelete}
                />
              ))}
            </div>
          </div>
          );
        })
      )}

      {/* ── By Rating Section ── */}
      {!search && groupedByRating.length > 0 && (
        groupedByRating.map(({ rating, films: ratingFilms }) => (
          <div key={`rating-${rating}`} className="fr-section">
            <div className="fr-sec-head">
              <div>
                <div className="fr-sec-title">{rating} Star Ratings</div>
                <div className="fr-sec-count">
                  {ratingFilms.length} {ratingFilms.length === 1 ? "entry" : "entries"}
                </div>
              </div>
              <div className="fr-arrows">
                <button className="fr-btn-icon" onClick={() => document.getElementById(`rating-${rating}`)?.scrollBy({ left: -300, behavior: "smooth" })}>
                  <ChevronLeft size={15} />
                </button>
                <button className="fr-btn-icon" onClick={() => document.getElementById(`rating-${rating}`)?.scrollBy({ left: 300, behavior: "smooth" })}>
                  <ChevronRight size={15} />
                </button>
              </div>
            </div>
            <div id={`rating-${rating}`} className="fr-strip">
              {ratingFilms.map(film => (
                <FilmCard
                  key={film.id}
                  film={film}
                  onView={openDetail}
                  onEdit={openEdit}
                  onDelete={handleDelete}
                />
              ))}
            </div>
          </div>
        ))
      )}

      {/* ── Modals ── */}
      {modal === "detail" && selected && (
        <DetailModal
          film={selected}
          onClose={closeModal}
          onEdit={f => { setSelected(f); setModal("form"); }}
          onDelete={handleDelete}
        />
      )}
      {modal === "form" && (
        <FormModal
          film={selected}
          onClose={closeModal}
          onSave={handleSave}
        />
      )}
    </div>
  );
}
