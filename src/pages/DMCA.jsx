import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function DMCA() {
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
          <h1 className="text-3xl sm:text-4xl font-bold mb-3">
            DMCA &amp; Copyright Policy
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-500">
            Last updated: November 27, 2026
          </p>
        </div>

        {/* Content */}
        <div className="prose prose-gray dark:prose-invert max-w-none prose-headings:font-bold prose-h2:text-xl prose-h2:mt-10 prose-h2:mb-4 prose-p:text-gray-600 dark:prose-p:text-gray-400 prose-p:leading-relaxed prose-li:text-gray-600 dark:prose-li:text-gray-400">
          <h2>Our Commitment to Copyright</h2>
          <p>
            VidSaver respects the intellectual property rights of others and
            is committed to complying with the Digital Millennium Copyright Act
            (DMCA) and other applicable copyright laws. Our Service is designed
            as a tool, and we do not host, store, or distribute copyrighted
            content. We encourage all users to only download content they have
            the legal right to access.
          </p>
          <p>
            While VidSaver does not directly store or serve copyrighted
            files, we take copyright concerns seriously and will work promptly
            to address any valid claims.
          </p>

          <h2>Filing a DMCA Takedown Notice</h2>
          <p>
            If you are a copyright owner or an authorized agent and believe
            that content accessible through our Service infringes your
            copyright, you may submit a DMCA takedown notice. Your notice
            must include the following information:
          </p>
          <ol>
            <li>
              <strong>Identification of the copyrighted work:</strong> A
              description of the copyrighted work you claim has been infringed,
              or a representative list if multiple works are involved.
            </li>
            <li>
              <strong>Identification of the infringing material:</strong> A
              description of the material you claim is infringing and that you
              want removed, with enough detail for us to locate it (e.g.,
              specific URLs or descriptions of content).
            </li>
            <li>
              <strong>Your contact information:</strong> Your name, mailing
              address, telephone number, and email address.
            </li>
            <li>
              <strong>Good faith statement:</strong> A statement that you have
              a good faith belief that use of the material is not authorized by
              the copyright owner, its agent, or the law.
            </li>
            <li>
              <strong>Accuracy statement:</strong> A statement, under penalty
              of perjury, that the information in your notice is accurate and
              that you are the copyright owner or authorized to act on the
              owner's behalf.
            </li>
            <li>
              <strong>Signature:</strong> A physical or electronic signature
              of the copyright owner or a person authorized to act on their
              behalf.
            </li>
          </ol>
          <p>
            Please send your DMCA takedown notice to:{' '}
            <a
              href="mailto:dmca@VidSaver.app"
              className="text-purple-500 hover:text-purple-400"
            >
              dmca@VidSaver.app
            </a>
          </p>

          <h2>Counter-Notification Process</h2>
          <p>
            If you believe that material was removed or disabled as a result
            of a mistake or misidentification, you may submit a
            counter-notification. Your counter-notification must include:
          </p>
          <ol>
            <li>
              <strong>Identification of the material:</strong> A description
              of the material that was removed and where it appeared before
              removal.
            </li>
            <li>
              <strong>Good faith statement:</strong> A statement under penalty
              of perjury that you have a good faith belief that the material
              was removed or disabled as a result of mistake or
              misidentification.
            </li>
            <li>
              <strong>Consent to jurisdiction:</strong> A statement that you
              consent to the jurisdiction of the federal court in your
              district (or, if outside the United States, any judicial
              district in which VidSaver may be found), and that you will
              accept service of process from the party who filed the original
              takedown notice.
            </li>
            <li>
              <strong>Your contact information:</strong> Your name, address,
              telephone number, and email address.
            </li>
            <li>
              <strong>Signature:</strong> Your physical or electronic signature.
            </li>
          </ol>
          <p>
            Counter-notifications should be sent to:{' '}
            <a
              href="mailto:dmca@VidSaver.app"
              className="text-purple-500 hover:text-purple-400"
            >
              dmca@VidSaver.app
            </a>
          </p>
          <p>
            Upon receipt of a valid counter-notification, we will forward it
            to the original complainant and may restore the removed material
            within 10–14 business days unless the complainant initiates a
            court action.
          </p>

          <h2>Repeat Infringer Policy</h2>
          <p>
            In accordance with the DMCA and other applicable laws, VidSaver
            has adopted a policy of terminating, in appropriate circumstances,
            access for users who are deemed to be repeat infringers. We may
            also, at our sole discretion, limit access to the Service or
            terminate the ability to use the Service for any users who
            infringe any intellectual property rights of others, whether or
            not there is any repeat infringement.
          </p>

          <h2>Modifications to This Policy</h2>
          <p>
            We reserve the right to modify this DMCA and Copyright Policy at
            any time. Changes will be posted on this page with an updated
            effective date. Your continued use of the Service after any such
            changes constitutes acceptance of the new policy.
          </p>

          <h2>Contact Information</h2>
          <p>
            For any copyright-related inquiries, please contact our
            designated DMCA agent at:
          </p>
          <ul>
            <li>
              <strong>Email:</strong>{' '}
              <a
                href="mailto:dmca@VidSaver.app"
                className="text-purple-500 hover:text-purple-400"
              >
                dmca@VidSaver.app
              </a>
            </li>
            <li>
              <strong>Subject Line:</strong> DMCA Notice – VidSaver
            </li>
          </ul>
          <p>
            We aim to respond to all valid DMCA notices within 2–5 business
            days.
          </p>
        </div>
      </div>
    </div>
  );
}
