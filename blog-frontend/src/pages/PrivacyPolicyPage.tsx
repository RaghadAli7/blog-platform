import { Helmet } from 'react-helmet-async';
export function PrivacyPolicyPage() {
  return (
     <>
    <Helmet>
      <title>Privacy Policy — Blog Platform</title>
      <meta name="description" content="Our GDPR-compliant privacy policy." />
    </Helmet>
    <div className="page page--narrow">
      <h1 className="page__title">Privacy Policy</h1>
      <p className="page__lead">
        We take your privacy seriously and comply with the General Data
        Protection Regulation (GDPR / DSGVO).
      </p>

      <h2>1. Data we collect</h2>
      <p>
        We collect only the data required to operate the platform: your name,
        email address, and authentication tokens. We do not collect analytics
        data unless you explicitly accept cookies.
      </p>

      <h2>2. Cookies</h2>
      <p>
        We use a single functional cookie to remember your consent choice. No
        third-party tracking cookies are set without your permission.
      </p>

      <h2>3. Your rights</h2>
      <ul>
        <li>The right to access your data</li>
        <li>The right to correct inaccurate data</li>
        <li>The right to request deletion of your account</li>
        <li>The right to withdraw consent at any time</li>
      </ul>

      <h2>4. Contact</h2>
      <p>
        For any privacy-related request, please contact us at{' '}
        <a href="mailto:privacy@example.com">privacy@example.com</a>.
      </p>
    </div>
     </>
  );
}