
import type { Metadata } from "next";
import LegalPage from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Privacy Policy | ZENTRIX AI",
  description: "How ZENTRIX AI collects, uses, stores and protects information.",
};

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      description="This Privacy Policy explains how ZENTRIX AI handles information when you use our website, AI services and WhatsApp experience."
      updated="December 21, 2026"
    >
      <h2>1. Who we are</h2>
      <p>
        ZENTRIX AI is an artificial intelligence service operated by Ayanfe
        Innovation Labs Limited. For privacy questions, contact
        bizstarter.support@gmail.com.
      </p>

      <h2>2. Information we may collect</h2>
      <p>Depending on the features you use, we may process:</p>
      <ul>
        <li>Account information, such as your email address and account identifiers.</li>
        <li>Messages, prompts, files or other content you choose to submit to ZENTRIX AI.</li>
        <li>For WhatsApp interactions, your WhatsApp identifier or phone number, message text, message identifier and message timestamps supplied through Meta.</li>
        <li>Technical information such as browser, device, diagnostic and service-usage data made available to our hosting and security services.</li>
      </ul>
      <p>
        Do not submit passwords, payment-card details, government identifiers or
        other highly sensitive information unless a feature specifically asks
        for it and explains why.
      </p>

      <h2>3. How we use information</h2>
      <p>We use information as reasonably necessary to:</p>
      <ul>
        <li>Provide AI conversations and respond to your requests.</li>
        <li>Maintain conversation context and, where supported, account features.</li>
        <li>Operate, secure, troubleshoot and improve the service.</li>
        <li>Prevent abuse, investigate service issues and comply with legal obligations.</li>
        <li>Respond to support, privacy and data-deletion requests.</li>
      </ul>

      <h2>4. AI processing and service providers</h2>
      <p>
        Your prompts and conversation content may be processed by third-party
        infrastructure and AI providers that help us operate ZENTRIX AI. These
        may include hosting, database, AI-model and messaging providers such as
        Vercel, Supabase, our configured AI providers and Meta/WhatsApp. Their
        handling of information is also subject to their own terms and privacy
        policies.
      </p>
      <p>
        AI-generated responses can be inaccurate or incomplete. Avoid relying
        on them as a substitute for qualified professional advice.
      </p>

      <h2>5. WhatsApp messages</h2>
      <p>
        If you contact ZENTRIX AI through WhatsApp, Meta provides message-event
        information needed to deliver the conversation. We may store the
        WhatsApp identifier, message identifier, message text, role and
        timestamp in our database so that we can process the request, prevent
        duplicate processing and maintain recent conversation context.
      </p>
      <p>
        WhatsApp use is also subject to WhatsApp&apos;s and Meta&apos;s applicable terms
        and privacy information. Stopping a conversation does not automatically
        erase messages already stored by us.
      </p>

      <h2>6. Cookies and similar technologies</h2>
      <p>
        The website and its authentication or security providers may use
        cookies or similar technologies to maintain sessions, remember
        preferences and protect the service. Disabling cookies may affect
        features that depend on them.
      </p>

      <h2>7. Sharing and international processing</h2>
      <p>
        We do not sell your personal information. We may share information
        with service providers that process it on our behalf, where required by
        law, to protect rights and safety, or as part of a business
        reorganisation. Providers may process information in countries other
        than the one where you live, subject to applicable safeguards.
      </p>

      <h2>8. Retention and security</h2>
      <p>
        We retain information for as long as reasonably needed to provide the
        service, maintain security and records, resolve disputes and meet legal
        obligations. Retention periods can vary by data type and feature. We
        use reasonable technical and organisational safeguards, but no online
        service can guarantee absolute security.
      </p>

      <h2>9. Your choices and privacy requests</h2>
      <p>
        You may request access, correction or deletion of personal information
        by emailing bizstarter.support@gmail.com. We may need to verify your
        identity before acting. Some information may be retained where the law
        permits or requires it.
      </p>

      <h2>10. Children</h2>
      <p>
        ZENTRIX AI is not intended for children under 13. If you believe a
        child has provided personal information inappropriately, contact us so
        we can review the request.
      </p>

      <h2>11. Changes to this policy</h2>
      <p>
        We may update this policy as the service changes. The effective date
        shown above indicates when this version was last published. Material
        changes may also be communicated through the service where appropriate.
      </p>

      <h2>12. Contact</h2>
      <p>
        For privacy questions or requests, email{" "}
        <a href="mailto:bizstarter.support@gmail.com">bizstarter.support@gmail.com</a>.
      </p>
    </LegalPage>
  );
}
