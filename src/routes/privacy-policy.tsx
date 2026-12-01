import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/PageShell";
import { STORE } from "@/lib/store-info";

export const Route = createFileRoute("/privacy-policy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy | Priince Jewellers" },
      { name: "description", content: "Privacy Policy of Priince Jewellers, A Unit Of SBSKK." },
      { property: "og:title", content: "Privacy Policy | Priince Jewellers" },
      { property: "og:description", content: "Privacy Policy of Priince Jewellers, A Unit Of SBSKK." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: PrivacyPolicyPage,
});

function PrivacyPolicyPage() {
  return (
    <PageShell>
      <article className="mx-auto max-w-3xl">
        <h1 className="text-3xl font-semibold text-site-import-primary">Privacy Policy</h1>
        <section className="mt-6">
          <h2 className="text-xl font-semibold">Information we collect</h2>
          <p className="mt-2 text-site-import-muted-foreground">When you contact us by phone, email or WhatsApp, or visit our store, we may collect your name, phone number, email address and the details of the jewellery you are interested in.</p>
        </section>
        <section className="mt-6">
          <h2 className="text-xl font-semibold">How we use it</h2>
          <p className="mt-2 text-site-import-muted-foreground">We use your details only to answer your questions, process orders, arrange store visits and share updates you have asked for. We never sell your personal information.</p>
        </section>
        <section className="mt-6">
          <h2 className="text-xl font-semibold">Cart on this website</h2>
          <p className="mt-2 text-site-import-muted-foreground">Items you add to the cart are saved only in your own browser so they are still there when you return. They are not sent to us until you choose to order on WhatsApp.</p>
        </section>
        <section className="mt-6">
          <h2 className="text-xl font-semibold">WhatsApp and third-party services</h2>
          <p className="mt-2 text-site-import-muted-foreground">Messages you send through WhatsApp are handled by WhatsApp under its own privacy policy. Store location links open Google Maps.</p>
        </section>
        <section className="mt-6">
          <h2 className="text-xl font-semibold">Your choices</h2>
          <p className="mt-2 text-site-import-muted-foreground">You can ask us at any time to see, correct or delete the details we hold about you by contacting us.</p>
        </section>
        <section className="mt-6">
          <h2 className="text-xl font-semibold">Contact</h2>
          <p className="mt-2 text-site-import-muted-foreground">Questions? Call {STORE.phone} or email {STORE.email}.</p>
        </section>
      </article>
    </PageShell>
  );
}
