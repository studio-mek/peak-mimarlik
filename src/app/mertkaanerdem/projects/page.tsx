"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { getProjects, deleteProject, saveProject } from "@/lib/data-service";
import { Project } from "@/types";
import { 
  Plus, 
  Search, 
  Edit3, 
  Trash2, 
  Star, 
  StarOff
} from "lucide-react";

export default function AdminProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<string>("all");
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    const data = await getProjects();
    setProjects(data);
    setLoading(false);
  };

  useEffect(() => {
    load();
  }, []);

  const handleDelete = async (id: string, title: string) => {
    if (confirm(`"${title}" adlı projeyi silmek istediğinize emin misiniz?`)) {
      await deleteProject(id);
      load();
    }
  };

  const handleToggleFeatured = async (project: Project) => {
    await saveProject({
      ...project,
      is_featured: !project.is_featured,
    });
    load();
  };

  const filtered = projects.filter((p) => {
    const matchesSearch = 
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.category.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCat = categoryFilter === "all" || p.category === categoryFilter;
    return matchesSearch && matchesCat;
  });

  return (
    <div className="space-y-6 text-neutral-900">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-neutral-200 pb-6">
        <div>
          <h1 className="text-2xl font-display font-bold text-neutral-900">
            Proje Portfolyosu Yönetimi
          </h1>
          <p className="text-xs text-neutral-600 font-medium mt-1">
            Projeleri ekleyin, düzenleyin, sıralayın ve ana sayfada öne çıkarın
          </p>
        </div>

        <Link
          href="/mertkaanerdem/projects/new"
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-neutral-900 text-white text-xs font-bold uppercase tracking-wider rounded-xl hover:bg-black transition-all self-start shadow-sm"
        >
          <Plus className="w-4 h-4" />
          <span>Yeni Proje Ekle</span>
        </Link>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row gap-3 items-center justify-between">
        <div className="relative w-full sm:w-80">
          <input
            type="text"
            placeholder="Proje veya konum ara..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-white border border-neutral-300 text-xs text-neutral-900 focus:outline-none focus:ring-2 focus:ring-neutral-900 transition"
          />
          <Search className="w-4 h-4 text-neutral-500 absolute left-3 top-1/2 -translate-y-1/2" />
        </div>

        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-white border border-neutral-300 text-xs text-neutral-900 focus:outline-none focus:ring-2 focus:ring-neutral-900 font-bold"
        >
          <option value="all">Tüm Kategoriler</option>
          <option value="Konut">Konut</option>
          <option value="Ticari">Ticari</option>
          <option value="İç Mimari">İç Mimari</option>
          <option value="Villa">Villa</option>
          <option value="Kültürel & Kamusal">Kültürel & Kamusal</option>
        </select>
      </div>

      {/* Projects List Table */}
      <div className="border border-neutral-200 rounded-xl overflow-hidden shadow-sm bg-white">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-neutral-100 border-b border-neutral-300 uppercase tracking-wider text-neutral-700 font-bold">
              <tr>
                <th className="p-4">Proje</th>
                <th className="p-4">Kategori</th>
                <th className="p-4">Konum & Yıl</th>
                <th className="p-4 text-center">Öne Çıkar</th>
                <th className="p-4 text-right">İşlemler</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-200">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={5} className="p-8 text-center text-neutral-500 font-medium">
                    Arama kriterine uygun proje bulunamadı.
                  </td>
                </tr>
              ) : (
                filtered.map((p) => (
                  <tr key={p.id} className="hover:bg-neutral-50 transition-colors">
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-lg bg-neutral-200 overflow-hidden shrink-0 border border-neutral-300">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={p.cover_image} alt={p.title} className="w-full h-full object-cover" />
                        </div>
                        <div>
                          <div className="font-bold text-neutral-900 text-sm">{p.title}</div>
                          <div className="text-neutral-500 text-[11px] font-mono">slug: {p.slug}</div>
                        </div>
                      </div>
                    </td>

                    <td className="p-4">
                      <span className="px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-neutral-100 text-neutral-800 border border-neutral-300">
                        {p.category}
                      </span>
                    </td>

                    <td className="p-4 text-neutral-700">
                      <div className="font-bold text-neutral-900">{p.location}</div>
                      <div className="font-medium text-xs">{p.year} • {p.area}</div>
                    </td>

                    <td className="p-4 text-center">
                      <button
                        onClick={() => handleToggleFeatured(p)}
                        className={`p-2 rounded-lg transition-colors cursor-pointer ${
                          p.is_featured
                            ? "text-amber-600 bg-amber-100 border border-amber-300"
                            : "text-neutral-400 hover:text-neutral-900"
                        }`}
                        title={p.is_featured ? "Öne çıkarıldı (Tıklayıp kaldır)" : "Öne çıkar"}
                      >
                        {p.is_featured ? <Star className="w-4 h-4 fill-amber-500" /> : <StarOff className="w-4 h-4" />}
                      </button>
                    </td>

                    <td className="p-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Link
                          href={`/mertkaanerdem/projects/${p.id}`}
                          className="p-2 rounded-lg border border-neutral-300 text-neutral-900 hover:bg-neutral-900 hover:text-white transition-colors"
                          title="Düzenle"
                        >
                          <Edit3 className="w-4 h-4" />
                        </Link>
                        <button
                          onClick={() => handleDelete(p.id, p.title)}
                          className="p-2 rounded-lg border border-red-200 text-red-600 hover:bg-red-600 hover:text-white transition-colors cursor-pointer"
                          title="Sil"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
