export const metadata = { title: 'Accessibility — NOMAD' };

export default function AccessibilityPage() {
  return (
    <div className="pt-14">
      <section className="mx-auto max-w-content px-6 py-section">
        <p className="mono-label">Commitment</p>
        <h1 className="mt-3 font-heading text-h1 font-semibold text-ink">Accessibility</h1>
        <div className="mt-8 space-y-4 text-text-secondary">
          <p>
            NOMAD is a demonstration experience. In a production build we aim for WCAG 2.2 AA: keyboard
            navigation, sufficient contrast, semantic markup, and respect for reduced-motion preferences.
          </p>
          <p>This page is a placeholder so the demo&apos;s footer links resolve cleanly.</p>
        </div>
      </section>
    </div>
  );
}
