"use client";

import React, { useState, useEffect } from "react";
import {
  getContactMessages,
  markContactMessageRead,
  deleteContactMessage,
} from "@/lib/data-service";
import { ContactMessage } from "@/types";
import { Mail, Phone, Clock, MessageSquare, Check, Trash2 } from "lucide-react";

export default function AdminMessagesPage() {
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);

  useEffect(() => {
    getContactMessages()
      .then((data) => {
        setMessages(data);
      })
      .catch((err) => {
        console.error(err);
        setError("Mesajlar yüklenirken bir hata oluştu.");
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const handleMarkRead = async (msg: ContactMessage) => {
    if (!msg.id || msg.is_read) return;
    setError(null);
    setBusyId(msg.id);
    try {
      await markContactMessageRead(msg.id);
      setMessages((prev) =>
        prev.map((m) => (m.id === msg.id ? { ...m, is_read: true } : m))
      );
    } catch (err) {
      setError(
        err instanceof Error && err.message
          ? err.message
          : "Mesaj okundu olarak işaretlenemedi."
      );
    } finally {
      setBusyId(null);
    }
  };

  const handleDelete = async (msg: ContactMessage) => {
    if (!msg.id) return;
    if (!confirm("Bu mesajı silmek istediğinize emin misiniz?")) return;
    setError(null);
    setBusyId(msg.id);
    try {
      await deleteContactMessage(msg.id);
      setMessages((prev) => prev.filter((m) => m.id !== msg.id));
    } catch (err) {
      setError(
        err instanceof Error && err.message
          ? err.message
          : "Mesaj silinirken bir hata oluştu."
      );
    } finally {
      setBusyId(null);
    }
  };

  const unreadCount = messages.filter((m) => !m.is_read).length;

  return (
    <div className="space-y-6 text-neutral-900">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-neutral-200 pb-6">
        <div>
          <h1 className="text-2xl font-display font-bold text-neutral-900">
            Gelen İletişim Mesajları
          </h1>
          <p className="text-xs text-neutral-600 font-medium mt-1">
            Web sitesindeki &ldquo;Hakkımızda & İletişim&rdquo; formundan gönderilen müşteri mesajları
          </p>
        </div>
        {unreadCount > 0 && (
          <span className="inline-flex items-center gap-2 self-start sm:self-auto px-3 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-bold">
            <span className="w-2 h-2 rounded-full bg-blue-600" />
            <span>{unreadCount} Okunmamış</span>
          </span>
        )}
      </div>

      {error && (
        <div
          role="alert"
          className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-semibold"
        >
          {error}
        </div>
      )}

      {/* Messages List */}
      <div className="space-y-4">
        {loading ? (
          <div className="space-y-4 animate-pulse" aria-busy="true">
            {[0, 1].map((idx) => (
              <div
                key={idx}
                className="p-6 rounded-xl border border-neutral-200 bg-neutral-50 space-y-3"
              >
                <div className="h-5 w-48 rounded bg-neutral-200" />
                <div className="h-16 w-full rounded bg-neutral-200" />
              </div>
            ))}
          </div>
        ) : messages.length === 0 ? (
          <div className="py-16 text-center text-neutral-500 space-y-2">
            <MessageSquare className="w-8 h-8 mx-auto opacity-40 text-neutral-900" />
            <p className="text-sm font-medium">Henüz gelen bir iletişim mesajı bulunmuyor.</p>
          </div>
        ) : (
          messages.map((msg, idx) => {
            const isUnread = !msg.is_read;
            const isBusy = busyId === msg.id;

            return (
              <div
                key={msg.id || idx}
                onClick={() => isUnread && handleMarkRead(msg)}
                className={`p-5 sm:p-6 rounded-xl border space-y-3 shadow-sm transition-colors ${
                  isUnread
                    ? "border-blue-300 bg-blue-50/40 cursor-pointer hover:bg-blue-50/70"
                    : "border-neutral-200 bg-neutral-50"
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-neutral-200 pb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-neutral-900 flex items-center justify-center text-white font-bold text-xs shrink-0">
                      {(msg.name || "M").slice(0, 2).toUpperCase()}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        {isUnread && (
                          <span
                            className="w-2.5 h-2.5 rounded-full bg-blue-600 shrink-0"
                            title="Okunmamış mesaj"
                            aria-label="Okunmamış mesaj"
                          />
                        )}
                        <h3 className="font-bold text-sm text-neutral-900">{msg.name}</h3>
                        {msg.subject && (
                          <span className="text-[11px] px-2 py-0.5 rounded-full bg-neutral-200/80 text-neutral-700 font-semibold">
                            {msg.subject}
                          </span>
                        )}
                      </div>
                      <div className="flex flex-wrap items-center gap-3 text-xs text-neutral-600 font-medium mt-0.5">
                        <a
                          href={`mailto:${msg.email}`}
                          onClick={(e) => e.stopPropagation()}
                          className="hover:underline flex items-center gap-1 text-neutral-800"
                        >
                          <Mail className="w-3.5 h-3.5 text-neutral-900" />
                          <span>{msg.email}</span>
                        </a>
                        {msg.phone && (
                          <a
                            href={`tel:${msg.phone}`}
                            onClick={(e) => e.stopPropagation()}
                            className="hover:underline flex items-center gap-1 text-neutral-800"
                          >
                            <Phone className="w-3.5 h-3.5 text-neutral-900" />
                            <span>{msg.phone}</span>
                          </a>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="text-[11px] text-neutral-600 font-semibold flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-neutral-900" />
                      <span>
                        {msg.created_at
                          ? new Date(msg.created_at).toLocaleDateString("tr-TR", {
                              day: "numeric",
                              month: "long",
                              year: "numeric",
                              hour: "2-digit",
                              minute: "2-digit",
                            })
                          : "Yeni"}
                      </span>
                    </div>

                    {isUnread ? (
                      <button
                        type="button"
                        disabled={isBusy}
                        onClick={(e) => {
                          e.stopPropagation();
                          handleMarkRead(msg);
                        }}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-[11px] font-bold transition-colors disabled:opacity-50 cursor-pointer"
                      >
                        <Check className="w-3 h-3" />
                        <span>Okundu</span>
                      </button>
                    ) : (
                      <button
                        type="button"
                        disabled={isBusy}
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDelete(msg);
                        }}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-red-50 hover:bg-red-100 text-red-700 border border-red-200 text-[11px] font-bold transition-colors disabled:opacity-50 cursor-pointer"
                        title="Mesajı Sil"
                      >
                        <Trash2 className="w-3 h-3" />
                        <span>Sil</span>
                      </button>
                    )}
                  </div>
                </div>

                <div className="text-sm text-neutral-900 font-normal leading-relaxed pt-1 bg-white p-4 rounded-lg border border-neutral-200">
                  {msg.message}
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
