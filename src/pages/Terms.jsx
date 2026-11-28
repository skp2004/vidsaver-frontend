import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function Terms() {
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
          <h1 className="text-3xl sm:text-4xl font-bold mb-3">Terms of Use</h1>
          <p className="text-sm text-gray-500 dark:text-gray-500">
            Last updated: November 27, 2026
          </p>
        </div>

        {/* Content */}
        <div className="prose prose-gray dark:prose-invert max-w-none prose-headings:font-bold prose-h2:text-xl prose-h2:mt-10 prose-h2:mb-4 prose-p:text-gray-600 dark:prose-p:text-gray-400 prose-p:leading-relaxed prose-li:text-gray-600 dark:prose-li:text-gray-400">
          <h2>1. Acceptance of Terms</h2>
          <p>
            By accessing and using VidSaver ("the Service"), you accept and
            agree to be bound by these Terms of Use. If you do not agree to
            these terms, you must not use the Service. We reserve the right to
            update these terms at any time, and continued use of the Service
            after changes constitutes acceptance of the updated terms.
          </p>

          <h2>2. Description of Service</h2>
          <p>
            VidSaver is a web-based tool that allows users to download publicly
            available video and audio content from the internet. The Service
            acts as an intermediary tool and does not host, store, or distribute
            any copyrighted content. All downloads are processed temporarily
            and automatically deleted from our servers.
          </p>

          <h2>3. Use License</h2>
          <p>
            We grant you a limited, non-exclusive, non-transferable,
            revocable license to use the Service for personal, non-commercial
            purposes subject to these Terms. This license does not include the
            right to:
          </p>
          <ul>
            <li>Use the Service for any unlawful purpose</li>
            <li>Download copyrighted content without authorization</li>
            <li>Redistribute, sell, or sublicense the Service or downloaded content</li>
            <li>Reverse engineer, decompile, or disassemble any part of the Service</li>
            <li>Use automated scripts, bots, or scrapers to access the Service</li>
            <li>Attempt to circumvent any security measures or rate limits</li>
          </ul>

          <h2>4. User Responsibilities</h2>
          <p>
            You are solely responsible for ensuring that your use of the
            Service complies with all applicable laws and regulations. You
            agree to only download content that you:
          </p>
          <ul>
            <li>Own or have created yourself</li>
            <li>Have explicit permission from the copyright holder to download</li>
            <li>Is in the public domain</li>
            <li>Is released under a license that permits downloading (e.g., Creative Commons)</li>
          </ul>

          <h2>5. Copyright and Intellectual Property</h2>
          <p>
            VidSaver respects the intellectual property rights of others and
            expects users to do the same. We comply with the Digital Millennium
            Copyright Act (DMCA) and will respond to valid takedown notices.
            If you believe your copyrighted work has been infringed, please
            see our{' '}
            <Link to="/dmca" className="text-purple-500 hover:text-purple-400">
              DMCA Policy
            </Link>{' '}
            for instructions on filing a takedown notice.
          </p>

          <h2>6. Prohibited Uses</h2>
          <p>You may not use the Service to:</p>
          <ul>
            <li>Download content that infringes on any copyright, trademark, or other intellectual property rights</li>
            <li>Download content that is illegal, harmful, threatening, abusive, or otherwise objectionable</li>
            <li>Interfere with or disrupt the Service or servers connected to the Service</li>
            <li>Transmit viruses, malware, or other harmful code</li>
            <li>Collect user data or personal information</li>
            <li>Use the Service for commercial purposes without our written consent</li>
          </ul>

          <h2>7. Disclaimer of Warranties</h2>
          <p>
            THE SERVICE IS PROVIDED "AS IS" AND "AS AVAILABLE" WITHOUT
            WARRANTIES OF ANY KIND, EITHER EXPRESS OR IMPLIED, INCLUDING BUT
            NOT LIMITED TO IMPLIED WARRANTIES OF MERCHANTABILITY, FITNESS FOR
            A PARTICULAR PURPOSE, AND NON-INFRINGEMENT. We do not warrant
            that the Service will be uninterrupted, timely, secure, or
            error-free, or that any defects will be corrected.
          </p>

          <h2>8. Limitation of Liability</h2>
          <p>
            TO THE FULLEST EXTENT PERMITTED BY APPLICABLE LAW, VidSaver AND
            ITS OPERATORS SHALL NOT BE LIABLE FOR ANY INDIRECT, INCIDENTAL,
            SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES, OR ANY LOSS OF
            PROFITS OR REVENUES, WHETHER INCURRED DIRECTLY OR INDIRECTLY, OR
            ANY LOSS OF DATA, USE, GOODWILL, OR OTHER INTANGIBLE LOSSES,
            RESULTING FROM YOUR USE OF THE SERVICE.
          </p>

          <h2>9. Indemnification</h2>
          <p>
            You agree to indemnify and hold harmless VidSaver, its operators,
            and affiliates from any claims, damages, losses, liabilities, and
            expenses (including attorneys' fees) arising out of or related to
            your use of the Service or violation of these Terms.
          </p>

          <h2>10. Service Modifications</h2>
          <p>
            We reserve the right to modify, suspend, or discontinue the
            Service (or any part thereof) at any time without notice. We
            shall not be liable to you or any third party for any
            modification, suspension, or discontinuation of the Service.
          </p>

          <h2>11. Governing Law</h2>
          <p>
            These Terms shall be governed by and construed in accordance with
            applicable laws, without regard to conflict of law principles.
            Any disputes arising from these Terms or the Service shall be
            resolved through good-faith negotiation before resorting to
            formal dispute resolution.
          </p>

          <h2>12. Contact</h2>
          <p>
            If you have any questions about these Terms of Use, please
            contact us at{' '}
            <a
              href="mailto:legal@VidSaver.app"
              className="text-purple-500 hover:text-purple-400"
            >
              legal@VidSaver.app
            </a>
            .
          </p>
        </div>
      </div>
    </div>
  );
}
