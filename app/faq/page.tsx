import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BackButton from "@/components/BackButton";
import { WHATSAPP_DISPLAY } from "@/lib/contact";
import { pageMetadata, SITE_URL } from "@/lib/seo";
import { graph, webPageNode, breadcrumbNode } from "@/lib/jsonld";
import JsonLd from "@/components/JsonLd";

const DESCRIPTION =
  "Answers to common questions about amneh orders, delivery, payment, returns and our skincare.";

export const metadata = pageMetadata({
  title: "FAQs",
  description: DESCRIPTION,
  path: "/faq",
});

const FAQS: { q: string; a: string }[] = [
  {
    q: "Where do you deliver?",
    a: "We deliver across Pakistan. International shipping is not available yet.",
  },
  {
    q: "How long does delivery take?",
    a: "Orders are processed within 1–2 business days. Delivery takes 2–3 business days in Karachi, Lahore and Islamabad, 3–5 business days in other major cities, and 5–7 business days in remote areas.",
  },
  {
    q: "How much is shipping?",
    a: "Shipping is free on orders above PKR 2,500. Orders below that have a flat delivery fee, shown at checkout before you confirm.",
  },
  {
    q: "What payment methods do you accept?",
    a: "We offer Cash on Delivery across Pakistan, along with the online payment options shown at checkout.",
  },
  {
    q: "How do I confirm or track my order?",
    a: "After you order, we send a WhatsApp message to confirm it. Once dispatched, you receive a tracking number by WhatsApp or email.",
  },
  {
    q: "Can I return or get a refund?",
    a: "As skincare is a personal-care product, undamaged items can't be returned or refunded. If your order arrives damaged, incorrect or defective, tell us within 7 days with photos and we'll replace it free of charge or offer a goodwill discount.",
  },
  {
    q: "Are your products suitable for sensitive skin?",
    a: "Our formulas use clean, caring ingredients, but every skin is different. We recommend a patch test before first use. Not sure what suits you? Book a free consultation with us on WhatsApp.",
  },
  {
    q: "How can I contact customer service?",
    a: `WhatsApp us at ${WHATSAPP_DISPLAY} (Mon–Sat, 10am–8pm PKT) or email amnehofficial@gmail.com.`,
  },
];

export default function FaqPage() {
  const data = graph([
    webPageNode({ path: "/faq", name: "FAQs", description: DESCRIPTION }),
    breadcrumbNode([{ name: "FAQs", path: "/faq" }], `${SITE_URL}/faq`),
  ]);

  return (
    <>
      <JsonLd data={data} />
      <Navbar />
      <main className="min-h-screen bg-[#f1efef] pt-[148px] pb-20">
        <div className="max-w-2xl mx-auto px-6">
          <div className="mb-6">
            <BackButton />
          </div>
          <p className="text-[10px] uppercase tracking-[0.35em] text-gray-400 mb-3">help</p>
          <h1 className="text-3xl font-bold uppercase tracking-tight text-gray-900 mb-10">FAQs</h1>

          <div className="divide-y divide-gray-200 border-y border-gray-200">
            {FAQS.map(({ q, a }) => (
              <details key={q} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[13px] uppercase tracking-[0.12em] text-gray-900 font-semibold">
                  {q}
                  <span className="text-lg leading-none text-gray-400 transition group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 text-[14px] leading-7 text-gray-600">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
