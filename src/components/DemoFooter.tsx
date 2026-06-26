'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { ExternalLink } from 'lucide-react';

import { siteConfig } from '@/lib/config';
import { resetSession } from '@/lib/snowplow-config';
import { buildUrlWithUtm } from '@/lib/utils';
import { isSignalsEnabled, setSignalsEnabled } from '@/lib/consent';

/**
 * Demo management footer — the one templated UI component. Structure and control order
 * (UTM Reload → Manage Consent → Signals → Watch Video) are identical across demos.
 * Themed to NOMAD's tokens but functionally standard.
 */
export default function DemoFooter() {
  const router = useRouter();
  const [signalsOn, setSignalsOn] = useState(true);
  const [signalsDropdownOpen, setSignalsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setSignalsOn(isSignalsEnabled());
  }, []);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setSignalsDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleUtmReload = () => {
    resetSession(); // newSession() BEFORE reload so UTMs attach to a fresh session
    const { sources, mediums, campaigns } = siteConfig.marketing.utmParameters;
    const newUrl = buildUrlWithUtm(window.location.href, undefined, { sources, mediums, campaigns });
    window.location.href = newUrl;
  };

  const handleManageConsent = () => {
    window.dispatchEvent(new CustomEvent('showConsentManager'));
  };

  const handleSignalsToggle = (enabled: boolean) => {
    setSignalsEnabled(enabled);
    setSignalsOn(enabled);
    setSignalsDropdownOpen(false);
  };

  const handleWatchVideo = () => {
    router.push('/video');
  };

  const crossDomainLinks = siteConfig.navigation.footerLinks.filter((l) => l.href.includes('snowplow.io'));
  const siteLinks = siteConfig.navigation.footerLinks.filter((l) => !l.href.includes('snowplow.io'));

  return (
    <footer className="border-t border-border bg-pine text-text-inverse">
      {/* Main footer content */}
      <div className="mx-auto max-w-page px-6 py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-12">
          {/* Brand column */}
          <div className="lg:col-span-2">
            <span className="font-heading text-3xl font-bold tracking-tight">{siteConfig.brand.name}</span>
            <p className="mt-3 max-w-xs text-sm text-text-inverse/70 leading-relaxed">
              {siteConfig.brand.tagline}
            </p>
            <p className="mt-6 mono-label !text-text-inverse/50">
              &copy; {new Date().getFullYear()} {siteConfig.brand.name} — Demo experience
            </p>
          </div>

          {/* Navigate column */}
          <div>
            <h4 className="mono-label !text-text-inverse/50 mb-4">Vehicles</h4>
            <ul className="space-y-3">
              {siteConfig.navigation.mainMenu.map((item, idx) => (
                <li key={idx}>
                  <a href={item.href} className="text-sm text-text-inverse/80 hover:text-white transition-colors">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal column */}
          {siteLinks.length > 0 && (
            <div>
              <h4 className="mono-label !text-text-inverse/50 mb-4">Company</h4>
              <ul className="space-y-3">
                {siteLinks.map((link, idx) => (
                  <li key={idx}>
                    <a
                      href={link.href}
                      target={link.href.startsWith('http') ? '_blank' : undefined}
                      rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                      className="text-sm text-text-inverse/80 hover:text-white transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>

      {/* Bottom bar: demo tools (left) + cross-domain links (right) */}
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-page flex-col gap-4 px-6 py-5 text-xs text-text-inverse/60 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-5">
            <span className="mono-label !text-text-inverse/40">Demo tools</span>

            {siteConfig.features.utmParameters && (
              <button onClick={handleUtmReload} className="hover:text-white transition-colors">
                UTM Reload
              </button>
            )}

            {siteConfig.features.consent && (
              <button onClick={handleManageConsent} className="hover:text-white transition-colors">
                Manage Consent
              </button>
            )}

            {siteConfig.features.signals && (
              <div className="relative" ref={dropdownRef}>
                <button
                  onClick={() => setSignalsDropdownOpen(!signalsDropdownOpen)}
                  className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
                >
                  <span className={`inline-block h-1.5 w-1.5 rounded-full ${signalsOn ? 'bg-accent' : 'bg-text-inverse/40'}`} />
                  Signals {signalsOn ? 'ON' : 'OFF'}
                </button>
                {signalsDropdownOpen && (
                  <div className="absolute bottom-full left-0 mb-2 w-44 overflow-hidden rounded-md border border-border bg-background shadow-lg z-50">
                    <button
                      onClick={() => handleSignalsToggle(true)}
                      className={`block w-full px-3 py-2 text-left text-xs hover:bg-surface ${signalsOn ? 'font-bold text-accent' : 'text-ink'}`}
                    >
                      Enable Signals
                    </button>
                    <button
                      onClick={() => handleSignalsToggle(false)}
                      className={`block w-full px-3 py-2 text-left text-xs hover:bg-surface ${!signalsOn ? 'font-bold text-ink' : 'text-text-secondary'}`}
                    >
                      Disable Signals
                    </button>
                  </div>
                )}
              </div>
            )}

            {siteConfig.features.video && (
              <button onClick={handleWatchVideo} className="hover:text-white transition-colors">
                Watch Video
              </button>
            )}
          </div>

          <div className="flex flex-1 flex-wrap items-center gap-5 sm:justify-end">
            {crossDomainLinks.map((link, idx) => (
              <a
                key={idx}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                title="Cross-domain tracking enabled"
                className="inline-flex items-center gap-1 hover:text-white transition-colors"
              >
                {link.label}
                <ExternalLink className="h-3 w-3 opacity-50" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
