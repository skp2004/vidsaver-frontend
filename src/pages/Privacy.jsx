import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function Privacy() {
  return (
    <div className="min-h-screen py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        {/* Back link */}
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm text-purple-500 hover:text-purple-400 mb-8 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </Link>

        {/* Header */}
        <div className="mb-12">
          <h1 className="text-3xl sm:text-4xl font-bold mb-3">Privacy Policy</h1>
          <p className="text-sm text-gray-500 dark:text-gray-500">
            Last updated: November 27, 2026
          </p>
        </div>

        {/* Content */}
        <div className="prose prose-gray dark:prose-invert max-w-none prose-headings:font-bold prose-h2:text-xl prose-h2:mt-10 prose-h2:mb-4 prose-p:text-gray-600 dark:prose-p:text-gray-400 prose-p:leading-relaxed prose-li:text-gray-600 dark:prose-li:text-gray-400">
          <p>
            Your privacy is important to us. This Privacy Policy explains what
            information we collect, how we use it, and your rights regarding
            your data when you use VidSaver ("the Service").
          </p>

          <h2>1. Information We Collect</h2>
          <p>
            We are committed to minimal data collection. We do <strong>not</strong>{' '}
            require registration, accounts, or any personal information to use
            the Service. The information we may collect includes:
          </p>
          <ul>
            <li>
              <strong>Anonymous Usage Analytics:</strong> We may collect
              anonymized, aggregate usage statistics such as page views, download
              counts, and general geographic region. This data cannot be used to
              identify individual users.
            </li>
            <li>
              <strong>Technical Information:</strong> Basic technical data such
              as browser type, operating system, and screen resolution may be
              collected for performance optimization purposes.
            </li>
            <li>
              <strong>Submitted URLs:</strong> URLs you submit for downloading
              are processed in real-time and are <strong>not stored</strong>{' '}
              permanently. They are retained only for the duration necessary to
              process your request and are automatically purged.
            </li>
          </ul>

          <h2>2. Information We Do NOT Collect</h2>
          <p>We want to be clear about what we do not collect:</p>
          <ul>
            <li>Names, email addresses, or any personal identifiers</li>
            <li>IP addresses (beyond what is technically necessary for a web connection)</li>
            <li>Download history or browsing activity</li>
            <li>Financial or payment information</li>
            <li>Social media profiles or account information</li>
          </ul>

          <h2>3. How We Use Information</h2>
          <p>The limited information we collect is used to:</p>
          <ul>
            <li>Process your download requests</li>
            <li>Improve and optimize the Service's performance and reliability</li>
            <li>Understand aggregate usage patterns to guide development</li>
            <li>Detect and prevent abuse or misuse of the Service</li>
          </ul>

          <h2>4. Cookies</h2>
          <p>
            We use only <strong>essential cookies</strong> required for the
            Service to function properly. These include:
          </p>
          <ul>
            <li>
              <strong>Theme preference:</strong> Stores your light/dark mode
              selection
            </li>
            <li>
              <strong>Session cookies:</strong> Temporary cookies necessary for
              processing download requests
            </li>
          </ul>
          <p>
            We do <strong>not</strong> use tracking cookies, advertising
            cookies, or any third-party cookies for behavioral tracking.
          </p>

          <h2>5. Third-Party Services</h2>
          <p>We may use the following third-party services:</p>
          <ul>
            <li>
              <strong>Hosting Provider:</strong> Our servers are hosted by a
              reputable cloud provider that maintains its own security and
              privacy practices.
            </li>
            <li>
              <strong>Anonymous Analytics:</strong> If used, analytics services
              are configured to collect only anonymized, aggregate data with
              no personal identifiers.
            </li>
          </ul>
          <p>
            We do not sell, trade, or share any data with third parties for
            marketing or advertising purposes.
          </p>

          <h2>6. Data Retention</h2>
          <ul>
            <li>
              <strong>Downloaded files:</strong> Temporarily stored during
              processing and automatically deleted within a short period
              (typically minutes).
            </li>
            <li>
              <strong>Submitted URLs:</strong> Not stored beyond the processing
              session.
            </li>
            <li>
              <strong>Analytics data:</strong> Anonymized aggregate data may be
              retained for up to 12 months for trend analysis.
            </li>
          </ul>

          <h2>7. Data Security</h2>
          <p>
            We implement appropriate technical and organizational measures to
            protect the limited data we process. This includes encrypted
            connections (HTTPS), regular security updates, and access controls.
            However, no method of transmission over the Internet is 100%
            secure, and we cannot guarantee absolute security.
          </p>

          <h2>8. Children's Privacy</h2>
          <p>
            The Service is not intended for children under 13 years of age. We
            do not knowingly collect any information from children. If you
            believe a child has provided us with data, please contact us so we
            can take appropriate action.
          </p>

          <h2>9. Your Rights</h2>
          <p>Since we collect minimal data, most traditional data rights (access, correction, deletion) are inherently addressed. However, you have the right to:</p>
          <ul>
            <li>Clear your browser cookies to remove any stored preferences</li>
            <li>Contact us with any privacy-related questions or concerns</li>
            <li>Request information about what data, if any, we hold related to your usage</li>
          </ul>

          <h2>10. Changes to This Policy</h2>
          <p>
            We may update this Privacy Policy from time to time. Any changes
            will be posted on this page with an updated "Last updated" date.
            Continued use of the Service after changes constitutes acceptance
            of the updated policy.
          </p>

          <h2>11. Contact Us</h2>
          <p>
            If you have any questions or concerns about this Privacy Policy,
            please contact us at{' '}
            <a
              href="mailto:privacy@VidSaver.app"
              className="text-purple-500 hover:text-purple-400"
            >
              privacy@VidSaver.app
            </a>
            .
          </p>
        </div>
      </div>
    </div>
  );
}
