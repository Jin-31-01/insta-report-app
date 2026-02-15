import { supabase } from "@/lib/supabase";

export default async function Page() {
  const { data, error } = await supabase
    .from("test")
    .select("*")
    .limit(1);

  return (
    <main style={{ padding: 24 }}>
      <h1>Supabase connection test</h1>
      <p>{error ? error.message : "Connected OK"}</p>
    </main>
  );
}