export const metadata = { title: 'Terms of Service — NOMAD' };

export default function TermsPage() {
  return (
    <div className="pt-14">
      <section className="mx-auto max-w-content px-6 py-section">
        <p className="mono-label">Legal</p>
        <h1 className="mt-3 font-heading text-h1 font-semibold text-ink">Terms of Service</h1>
        <div className="mt-8 space-y-4 text-text-secondary">
          <p>
            This is a demonstration experience for NOMAD, a fictional electric vehicle brand created
            to showcase Snowplow behavioral data creation. No vehicles are for sale and no agreement
            is formed by using this site.
          </p>
          <p>
            All product names, specifications, imagery, and pricing are illustrative. Any resemblance
            to a real manufacturer is coincidental.
          </p>
        </div>
      </section>
    </div>
  );
}
