import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/PageShell";
import { STORE } from "@/lib/store-info";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms & Conditions | Priince Jewellers" },
      { name: "description", content: "Terms & Conditions of Priince Jewellers, A Unit Of SBSKK." },
      { property: "og:title", content: "Terms & Conditions | Priince Jewellers" },
      { property: "og:description", content: "Terms & Conditions of Priince Jewellers, A Unit Of SBSKK." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: TermsConditionsPage,
});

function TermsConditionsPage() {
  return (
    <PageShell>
      <article className="mx-auto max-w-3xl">
        <h1 className="text-3xl font-semibold text-site-import-primary">Terms &amp; Conditions</h1>
        <section className="mt-6">
          <h2 className="text-xl font-semibold">About these terms</h2>
          <p className="mt-2 text-site-import-muted-foreground">These terms apply to your use of the Priince Jewellers website and to purchases made with Priince Jewellers, A Unit Of SBSKK.</p>
        </section>
        <section className="mt-6">
          <h2 className="text-xl font-semibold">Products and prices</h2>
          <p className="mt-2 text-site-import-muted-foreground">Product photos are for illustration. Final prices depend on the gold rate, weight, making charges and taxes on the day of purchase and are confirmed before payment.</p>
        </section>
        <section className="mt-6">
          <h2 className="text-xl font-semibold">Orders</h2>
          <p className="mt-2 text-site-import-muted-foreground">Orders placed through WhatsApp are confirmed only after we reply with the final price and you complete payment.</p>
        </section>
        <section className="mt-6">
          <h2 className="text-xl font-semibold">Certification</h2>
          <p className="mt-2 text-site-import-muted-foreground">Gold jewellery is hallmarked and diamond jewellery is supplied with a certificate where applicable.</p>
        </section>
        <section className="mt-6">
          <h2 className="text-xl font-semibold">Changes</h2>
          <p className="mt-2 text-site-import-muted-foreground">We may update these terms from time to time. The latest version is always available on this page.</p>
        </section>
        <section className="mt-6">
          <h2 className="text-xl font-semibold">Contact</h2>
          <p className="mt-2 text-site-import-muted-foreground">Questions? Call {STORE.phone} or email {STORE.email}.</p>
        </section>
      </article>
    </PageShell>
  );
}
