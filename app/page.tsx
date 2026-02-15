"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Home() {
  const [handle, setHandle] = useState("");
  const router = useRouter();

  const goToUserPage = () => {
    if (!handle.trim()) return;

    router.push(`/u/${encodeURIComponent(handle.trim())}`);
  };

  return (
    <main className="p-10">
      <h1 className="text-2xl font-bold">Insta Report</h1>

      <div className="mt-6 max-w-xl">
        <input
          className="border rounded p-2 w-full"
          placeholder="인스타 아이디 입력"
          value={handle}
          onChange={(e) => setHandle(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") goToUserPage();
          }}
        />

        <button
          className="mt-3 px-4 py-2 bg-black text-white rounded"
          onClick={goToUserPage}
        >
          검색
        </button>
      </div>
    </main>
  );
}