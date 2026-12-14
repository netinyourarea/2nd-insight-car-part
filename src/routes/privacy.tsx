import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy | Insights Car Part" },
      { name: "description", content: "How Insights Car Part collects, uses and protects customer and lead information." },
    ],
  }),
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <div className="px-4 py-16 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-3xl">
        <div className="text-xs font-bold uppercase tracking-[0.25em] text-primary">Legal</div>
        <h1 className="mt-2 font-display text-4xl font-bold sm:text-5xl">Privacy Policy</h1>
        <p className="mt-3 text-sm text-muted-foreground">Last updated: December 2026. How Insights Car Part collects, uses and protects customer and lead information.</p>
        <section className="mt-8"><h2 className="text-xl font-bold">Information we collect</h2><p className="mt-2 leading-relaxed text-muted-foreground">When you call us or submit a callback request we collect your name, phone number, email address, vehicle details (including VIN), and the parts you ask about. We also collect basic device and usage data through standard website logs.</p></section><section className="mt-8"><h2 className="text-xl font-bold">How we use it</h2><p className="mt-2 leading-relaxed text-muted-foreground">We use your information to verify fitment, quote prices, arrange freight delivery, honor warranties and respond to your requests. We may contact you by phone, text or email about your inquiry or order.</p></section><section className="mt-8"><h2 className="text-xl font-bold">Lead data protection</h2><p className="mt-2 leading-relaxed text-muted-foreground">Callback requests and call-list details are stored on access-controlled systems and are only available to staff who need them to serve you. We never sell your personal information.</p></section><section className="mt-8"><h2 className="text-xl font-bold">Sharing</h2><p className="mt-2 leading-relaxed text-muted-foreground">We share information only with freight carriers, payment processors and service providers who help us complete your order, and when required by law. VINs are used solely to verify compatibility.</p></section><section className="mt-8"><h2 className="text-xl font-bold">Payments</h2><p className="mt-2 leading-relaxed text-muted-foreground">We do not accept payments online. Payment details given by phone are used only to process your order and are not stored in our website.</p></section><section className="mt-8"><h2 className="text-xl font-bold">Your choices</h2><p className="mt-2 leading-relaxed text-muted-foreground">You may ask us to access, correct or delete your information, or to stop contacting you, by calling (888) 927-9986 or emailing parts@insightscarpart.com. State residents may have additional rights under applicable U.S. privacy laws.</p></section><section className="mt-8"><h2 className="text-xl font-bold">Cookies and analytics</h2><p className="mt-2 leading-relaxed text-muted-foreground">This website uses only essential storage and basic analytics to understand traffic. You can disable cookies in your browser settings.</p></section><section className="mt-8"><h2 className="text-xl font-bold">Changes</h2><p className="mt-2 leading-relaxed text-muted-foreground">We may update this policy from time to time. The date above shows the latest revision.</p></section>
      </div>
    </div>
  );
}
