import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BackButton from "@/components/BackButton";
import Link from "next/link";
import { waChatLink, WHATSAPP_DISPLAY } from "@/lib/contact";
import { pageMetadata, SITE_URL } from "@/lib/seo";
import { graph, webPageNode, breadcrumbNode } from "@/lib/jsonld";
import JsonLd from "@/components/JsonLd";

const DESCRIPTION =
  "Amneh refund policy: how damaged, incorrect or defective orders are resolved, and how to contact us.";

export const metadata = pageMetadata({
  title: "Refund Policy",
  description: DESCRIPTION,
  path: "/refund",
});

const h2 = "text-[11px] uppercase tracking-[0.25em] text-gray-900 mb-3 font-semibold";

export default function RefundPage() {
  const data = graph([
    webPageNode({ path: "/refund", name: "Refund Policy", description: DESCRIPTION }),
    breadcrumbNode([{ name: "Refund Policy", path: "/refund" }], `${SITE_URL}/refund`),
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
          <p className="text-[10px] uppercase tracking-[0.35em] text-gray-400 mb-3">policies</p>
          <h1 className="text-3xl font-bold uppercase tracking-tight text-gray-900 mb-10">Refund Policy</h1>

          <div className="space-y-8 text-[14px] leading-7 text-gray-600">
            <section>
              <h2 className={h2}>Overview</h2>
              <p>
                Our products are personal-care and skincare items. For hygiene and safety reasons,
                all sales of undamaged items are final and we do not offer cash, card or
                bank-transfer refunds, including on Cash on Delivery orders.
              </p>
            </section>

            <section>
              <h2 className={h2}>Damaged, Incorrect or Defective Orders</h2>
              <p>
                If your order arrives damaged, broken, incorrect or with a confirmed product defect,
                we will <strong>replace it free of charge</strong> or offer a goodwill discount
                toward a future order, at amneh.&apos;s discretion after reviewing your case.
              </p>
            </section>

            <section>
              <h2 className={h2}>Eligibility</h2>
              <ul className="space-y-2 list-none">
                {[
                  "Report the issue within 7 days of receiving your order.",
                  "Share your order number and clear photos of the product and packaging.",
                  "The issue must be genuine and verifiable, e.g. damaged in transit, wrong item delivered, or a confirmed defect.",
                  "Change-of-mind requests or ordering the wrong item by mistake are not eligible.",
                ].map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-gray-400" />
                    {item}
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <h2 className={h2}>How to Request</h2>
              <p>
                Message us on WhatsApp at{" "}
                <a href={waChatLink()} target="_blank" rel="noopener noreferrer" className="underline text-gray-900">
                  {WHATSAPP_DISPLAY}
                </a>{" "}
                or email{" "}
                <a href="mailto:amnehofficial@gmail.com" className="underline text-gray-900">
                  amnehofficial@gmail.com
                </a>
                . We usually respond within 24 hours.
              </p>
              <p className="mt-3">
                See also our{" "}
                <Link href="/returns" prefetch={false} className="underline text-gray-900">Return Policy</Link>.
              </p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
