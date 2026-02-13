"use client";

import { useCallback, useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";

type Bookmark = {
  id: string;
  title: string;
  url: string;
  created_at: string;
};

export default function BookmarksPage() {
  const [bookmarks, setBookmarks] = useState<Bookmark[]>([]);
  const [title, setTitle] = useState("");
  const [url, setUrl] = useState("");
  const { user, loading: authLoading } = useAuth();
  const [searchTerm, setSearchTerm] = useState("");


  const [bookmarksLoading, setBookmarksLoading] = useState(true);
    const filteredBookmarks = bookmarks.filter((bookmark) =>
  bookmark.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
  bookmark.url.toLowerCase().includes(searchTerm.toLowerCase())
);


  const router = useRouter();

  // 📥 Fetch Bookmarks (MOVE THIS UP)
const fetchBookmarks = useCallback(async () => {
  setBookmarksLoading(true);

  const { data, error } = await supabase
    .from("bookmarks")
    .select("*")
    .order("created_at", { ascending: false });

  if (!error && data) {
    setBookmarks(data);
  }

  setBookmarksLoading(false);
}, []);


useEffect(() => {
  if (user) {
    fetchBookmarks();
  }
}, [user, fetchBookmarks]);

useEffect(() => {
  if (!authLoading && !user) {
    router.push("/login");
  }
}, [authLoading, user, router]);



const handleLogout = async () => {
  await supabase.auth.signOut();
  router.push("/login");
};

  // ➕ Add Bookmark
const addBookmark = async () => {
  if (!title || !url || !user.id) return;

  const tempId = crypto.randomUUID();

  const newBookmark: Bookmark = {
    id: tempId,
    title,
    url,
    created_at: new Date().toISOString(),
  };

  // 🟢 Optimistically update UI
  setBookmarks((prev) => [newBookmark, ...prev]);

  setTitle("");
  setUrl("");

  const { error } = await supabase.from("bookmarks").insert([
    {
      title,
      url,
      user_id: user.id
    },
  ]);

  // 🔴 Rollback if error
  if (error) {
    setBookmarks((prev) =>
      prev.filter((bookmark) => bookmark.id !== tempId)
    );
    console.error("Insert failed:", error.message);
  }
};


  // ❌ Delete Bookmark
const deleteBookmark = async (id: string) => {
  const previous = bookmarks;

  // 🟢 Remove instantly
  setBookmarks((prev) => prev.filter((b) => b.id !== id));

  const { error } = await supabase
    .from("bookmarks")
    .delete()
    .eq("id", id);

  // 🔴 Rollback if error
  if (error) {
    setBookmarks(previous);
    console.error("Delete failed:", error.message);
  }
};


  // 🔄 Realtime
useEffect(() => {
  if (!user) return;

  const channel = supabase
    .channel("user-bookmarks")
    .on(
      "postgres_changes",
      {
        event: "*",
        schema: "public",
        table: "bookmarks",
        filter: `user_id=eq.${user.id}`,
      },
      fetchBookmarks
    )
    .subscribe();

  return () => {
    supabase.removeChannel(channel);
  };
}, [user]);



  return (
    <div className="p-8 max-w-2xl mx-auto">
      <div className="flex justify-between items-center mb-6">
  <h1 className="text-2xl font-bold">My Bookmarks</h1>
  <button
    onClick={handleLogout}
    className="text-sm text-gray-600 underline"
  >
    Logout
  </button>
</div>


      <div className="flex gap-2 mb-6">
        <input
          className="border p-2 flex-1"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <input
          className="border p-2 flex-1"
          placeholder="URL"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
        />
        <button
          onClick={addBookmark}
          className="bg-black text-white px-4 py-2"
        >
          Add
        </button>
      </div>
       {bookmarksLoading && (
  <p className="text-gray-500 mb-4">Loading bookmarks...</p>
)}
    <input
  type="text"
  placeholder="Search bookmarks..."
  value={searchTerm}
  onChange={(e) => setSearchTerm(e.target.value)}
  className="w-full p-2 mb-4 border rounded"
/>
{filteredBookmarks.length === 0 && !bookmarksLoading && (
  <p className="text-gray-500">No bookmarks found.</p>
)}


      <ul className="space-y-3">
        {filteredBookmarks.map((bookmark) => (
          <li
            key={bookmark.id}
            className="flex justify-between items-center border p-3"
          >
            <a
              href={bookmark.url}
              target="_blank"
              className="text-blue-600 underline"
            >
              {bookmark.title}
            </a>
            <button
              onClick={() => deleteBookmark(bookmark.id)}
              className="text-red-500"
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
