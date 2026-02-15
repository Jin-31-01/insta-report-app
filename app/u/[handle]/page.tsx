"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { supabase } from "@/lib/supabase";

type ReportItem = { text: string; link: string; createdAt: string };

export default function UserPage() {
  const params = useParams<{ handle: string }>();

  const rawHandle = params.handle;
  const handle = decodeURIComponent(rawHandle);

  const [text, setText] = useState("");
  const [link, setLink] = useState("");
  const [reports, setReports] = useState<ReportItem[]>([]);

  const loadReports = async () => {
    const { data, error } = await supabase
      .from("reports")
      .select("comment_text, report_reason, created_at")
      .eq("target_instagram_id", handle)
      .order("created_at", { ascending: false });

    console.log("LOAD (filtered)", { handle, data, error });

    if (error) {
      alert("불러오기 실패: " + error.message);
      return;
    }

    setReports(
      (data ?? []).map((r) => ({
        text: r.comment_text ?? "",
        link: r.report_reason ?? "",
        createdAt: r.created_at ?? "",
      }))
    );
  };

  useEffect(() => {
    if (!handle) return;
    loadReports();
  }, [handle]);

  const handleSubmit = async () => {
    if (!text.trim()) return;

    const { error } = await supabase.from("reports").insert({
      target_instagram_id: handle,
      comment_text: text,
      report_reason: link || "",
    });

    console.log("INSERT ERROR:", error);

    if (error) {
      alert("저장 실패: " + error.message);
      return;
    }

    setText("");
    setLink("");
    loadReports(); // 저장 후 전체 목록 다시 불러오기
  };

  return (
    <main className="p-10">
      <h1 className="text-2xl font-bold">@{handle}</h1>

      <div className="mt-6 border rounded p-4 w-full max-w-xl">
        <h2 className="font-semibold">제보하기</h2>

        <textarea
          className="mt-3 border rounded p-2 w-full h-24"
          placeholder="문제 댓글 내용"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />

        <input
          className="mt-2 border rounded p-2 w-full"
          placeholder="댓글/게시물 링크 (선택)"
          value={link}
          onChange={(e) => setLink(e.target.value)}
        />

        <button
          className="mt-3 px-4 py-2 bg-black text-white rounded"
          onClick={handleSubmit}
        >
          등록
        </button>
      </div>

      <div className="mt-8 w-full max-w-xl">
        <h2 className="font-semibold">제보 목록</h2>

        {reports.length === 0 ? (
          <p className="mt-3 text-sm text-gray-500">아직 제보가 없어요.</p>
        ) : (
          <ul className="mt-3 space-y-3">
            {reports.map((r, idx) => (
              <li key={idx} className="border rounded p-3">
                <div className="text-sm whitespace-pre-wrap">{r.text}</div>

                {r.link ? (
                  <a
                    className="text-sm underline mt-2 inline-block"
                    href={r.link}
                    target="_blank"
                    rel="noreferrer"
                  >
                    링크 열기
                  </a>
                ) : null}

                <div className="text-xs text-gray-500 mt-2">{r.createdAt}</div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </main>
  );
}