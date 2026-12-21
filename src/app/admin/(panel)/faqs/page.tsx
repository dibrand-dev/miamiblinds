import { createClient } from "@/lib/supabase/server";
import FaqsClient, { type Faq } from "./FaqsClient";
import { FAQ_PAGES } from "@/content/faq-pages";

type Row = { id: string; page: string; question: string; answer: string; published: boolean };

export default async function FaqsPage() {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("faqs")
    .select("id,page,question,answer,published")
    .order("page", { ascending: true })
    .order("sort_order", { ascending: true });
  const items: Faq[] = ((data ?? []) as Row[]).map((r) => ({ id: r.id, page: r.page, question: r.question, answer: r.answer, visible: r.published }));
  return <FaqsClient items={items} pages={FAQ_PAGES} failed={Boolean(error)} />;
}
