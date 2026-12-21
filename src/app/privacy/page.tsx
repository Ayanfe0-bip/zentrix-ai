
import type { Metadata } from "next";
import LegalPage from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Privacy Policy | ZENTRIX AI",
  description: "Learn how ZENTRIX AI collects, uses, stores, and protects your information.",
};

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      subtitle="How we collect, use, and protect your information when you use ZENTRIX AI."
      lastUpdated="December 21, 2026"
    >
      <section>
        <h2>1. Introduction</h2>
        <p>
          ZENTRIX AI is an artificial intelligence platform operated by
          Ayanfe Innovation Labs Limited. This Privacy Policy explains how we
          collect, use, store, and protect information when you access or use
          our website, applications, AI services, and WhatsApp integration.
        </p>
        <p>
          By using ZENTRIX AI, you acknowledge that your information may be
          processed as described in this policy.
        </p>
      </section>

      <section>
        <h2>2. Information We Collect</h2>
        <p>Depending on how you use our services, we may collect:</p>
        <ul>
          <li>
            <strong>Account information:</strong> Email address, account
            identifiers, and authentication-related information.
          </li>
          <li>
            <strong>Messages and content:</strong> Prompts, questions,
            conversations, and files or other content you submit.
          </li>
          <li>
            <strong>WhatsApp information:</strong> WhatsApp phone number or
            identifier, message content, message identifiers, and timestamps
            when you communicate with our WhatsApp service.
          </li>
          <li>
            <strong>Technical information:</strong> Browser, device,
            diagnostic, and security information generated when you use the
            platform.
          </li>
        </ul>
      </section>

      <section>
        <h2>3. How We Use Your Information</h2>
        <p>We use collected information to:</p>
        <ul>
          <li>Provide AI responses and operate the platform.</li>
          <li>Maintain relevant conversation context where supported.</li>
          <li>Manage accounts and authentication.</li>
          <li>Maintain platform security and prevent abuse.</li>
          <li>Diagnose technical problems and improve reliability.</li>
          <li>Respond to support requests and comply with legal obligations.</li>
        </ul>
      </section>

      <section>
        <h2>4. AI Processing and Third-Party Services</h2>
        <p>
          Your submitted messages may be processed by third-party providers
          that help us operate ZENTRIX AI. These may include hosting,
          database, artificial intelligence, and messaging providers such as
          Vercel, Supabase, configured AI providers, and Meta/WhatsApp.
        </p>
        <p>
          These providers process information according to their applicable
          terms, privacy policies, and service arrangements. We do not
          guarantee that every provider has identical privacy practices.
        </p>
      </section>

      <section>
        <h2>5. WhatsApp Communications</h2>
        <p>
          When you interact with ZENTRIX AI through WhatsApp, your messages
          and relevant WhatsApp identifiers may be transmitted to our
          systems so that we can process and respond to your requests.
          WhatsApp and Meta may separately process information under their
          own privacy policies and terms.
        </p>
      </section>

      <section>
        <h2>6. Cookies and Authentication</h2>
        <p>
          Our website and authentication providers may use cookies or
          similar technologies to maintain sessions, support account
          security, and provide essential functionality. Disabling certain
          cookies may affect some platform features.
        </p>
      </section>

      <section>
        <h2>7. Sharing of Information</h2>
        <p>
          We do not sell your personal information. We may share information
          only where reasonably necessary with:
        </p>
        <ul>
          <li>Service providers operating or supporting the platform.</li>
          <li>Authorities where disclosure is legally required.</li>
          <li>Relevant parties in a business transfer or reorganisation.</li>
        </ul>
      </section>

      <section>
        <h2>8. International Data Processing</h2>
        <p>
          Some service providers may process or store information in
          countries outside Nigeria. Where this occurs, information may be
          subject to the laws applicable in those locations.
        </p>
      </section>

      <section>
        <h2>9. Data Retention and Security</h2>
        <p>
          We retain information for as long as reasonably necessary to
          provide our services, maintain security, resolve disputes, and
          meet legal obligations.
        </p>
        <p>
          We use reasonable technical and organisational measures to protect
          information. However, no internet transmission or electronic
          storage system can be guaranteed to be completely secure.
        </p>
      </section>

      <section>
        <h2>10. Your Privacy Rights</h2>
        <p>
          Subject to applicable law and verification of your identity, you
          may request access to, correction of, or deletion of personal
          information we control.
        </p>
        <p>
          To make a privacy request, contact us using the email address
          below. Some information may need to be retained where required by
          law or for legitimate security purposes.
        </p>
      </section>

      <section>
        <h2>11. Children's Privacy</h2>
        <p>
          ZENTRIX AI is not intended for children under the age of 13. We do
          not knowingly collect personal information from children under
          13. If you believe a child has submitted personal information,
          please contact us.
        </p>
      </section>

      <section>
        <h2>12. Changes to This Policy</h2>
        <p>
          We may update this Privacy Policy as our services or legal
          obligations change. Updated versions will be published on this
          page with a revised date.
        </p>
      </section>

      <section>
        <h2>13. Contact Us</h2>
        <p>
          For questions, privacy requests, or concerns about this policy,
          contact:
        </p>
        <p>
          <strong>Ayanfe Innovation Labs Limited</strong>
          <br />
          Email: bizstarter.support@gmail.com
        </p>
      </section>
    </LegalPage>
  );
}
