import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/PageShell";
import { STORE } from "@/lib/store-info";

export const Route = createFileRoute("/return-policy")({
  head: () => ({
    meta: [
      { title: "Return Policy | Priince Jewellers" },
      { name: "description", content: "Return Policy of Priince Jewellers, A Unit Of SBSKK." },
      { property: "og:title", content: "Return Policy | Priince Jewellers" },
      { property: "og:description", content: "Return Policy of Priince Jewellers, A Unit Of SBSKK." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: ReturnPolicyPage,
});

function ReturnPolicyPage() {
  return (
    <PageShell>
      <article className="mx-auto max-w-3xl">
        <h1 className="text-3xl font-semibold text-site-import-primary">Return Policy</h1>
        <section className="mt-6">
          <h2 className="text-xl font-semibold">Returns and exchange</h2>
          <p className="mt-2 text-site-import-muted-foreground">Unused jewellery in its original condition can be returned or exchanged within 7 days of purchase with the original invoice.</p>
        </section>
        <section className="mt-6">
          <h2 className="text-xl font-semibold">Not eligible</h2>
          <p className="mt-2 text-site-import-muted-foreground">Customised, engraved or resized items and items showing wear or damage cannot be returned.</p>
        </section>
        <section className="mt-6">
          <h2 className="text-xl font-semibold">How to return</h2>
          <p className="mt-2 text-site-import-muted-foreground">Contact us on WhatsApp or by phone, then bring the item with its invoice and certificate to our store.</p>
        </section>
        <section className="mt-6">
          <h2 className="text-xl font-semibold">Refunds</h2>
          <p className="mt-2 text-site-import-muted-foreground">Approved refunds are issued to the original payment method within 7–10 working days, after inspection.</p>
        </section>
        <section className="mt-6">
          <h2 className="text-xl font-semibold">Lifetime exchange</h2>
          <p className="mt-2 text-site-import-muted-foreground">Gold jewellery bought from us can be exchanged at the prevailing gold rate, subject to standard deductions.</p>
        </section>
        <section className="mt-6">
          <h2 className="text-xl font-semibold">Contact</h2>
          <p className="mt-2 text-site-import-muted-foreground">Questions? Call {STORE.phone} or email {STORE.email}.</p>
        </section>
      </article>
    </PageShell>
  );
}
