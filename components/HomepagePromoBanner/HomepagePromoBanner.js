import { LANDING_PAGE, withOrderUtm } from 'constants/landingPageSeo';

import { useEffect, useState } from 'react';
import { event as trackEvent } from 'lib/gtag';

import styles from './HomepagePromoBanner.module.scss';

const DISMISSAL_KEY = 'december-student-promo-dismissed';
const PROMO_END_TIMESTAMP = Date.parse('2027-01-01T00:00:00-08:00');
const accountUrl = withOrderUtm(
  LANDING_PAGE.orderUrl,
  'december_student_promo'
);

export default function HomepagePromoBanner() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (
      Date.now() >= PROMO_END_TIMESTAMP ||
      window.localStorage.getItem(DISMISSAL_KEY)
    ) {
      return undefined;
    }

    const timeoutId = window.setTimeout(() => setIsVisible(true), 700);
    return () => window.clearTimeout(timeoutId);
  }, []);

  useEffect(() => {
    if (!isVisible) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsVisible(false);
        window.localStorage.setItem(DISMISSAL_KEY, 'true');
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isVisible]);

  if (!isVisible) return null;

  return (
    <section
      className={styles.promoBanner}
      aria-labelledby="student-promo-heading"
      aria-live="polite"
    >
      <button
        className={styles.dismissButton}
        type="button"
        aria-label="Dismiss December student offer"
        onClick={() => {
          setIsVisible(false);
          window.localStorage.setItem(DISMISSAL_KEY, 'true');
        }}
      >
        <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24">
          <path d="M6 6l12 12M18 6 6 18" />
        </svg>
      </button>
      <div className={styles.content}>
        <div className={styles.offer}>
          <p className={styles.eyebrow}>December student special</p>
          <h2 id="student-promo-heading" className={styles.heading}>
            Two free bluebooks + two free Scantrons
          </h2>
          <p className={styles.description}>
            Students with a Cal Poly Print &amp; Copy online account can pick up
            two free bluebooks and two free Scantron forms at Print &amp; Copy
            in the Kennedy Library (Building 35). Available through December 31,
            2026.
          </p>
        </div>
        <a
          className={styles.accountLink}
          aria-label="Create your account (opens in a new tab)"
          href={accountUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => {
            trackEvent('order_click', {
              event_category: 'conversion',
              event_label: 'december_student_promo',
              destination_url: LANDING_PAGE.orderUrl,
            });
          }}
        >
          Create your account
        </a>
      </div>
    </section>
  );
}
