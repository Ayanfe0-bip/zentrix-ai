
import type { Metadata } from "next";
import LegalPage from "@/components/legal-page";

export const metadata: Metadata = {
  title: "User Data Deletion | ZENTRIX AI",
  description: "How to request deletion of information associated with ZENTRIX AI.",
};

export default function DataDeletionPage() {
  return (
    <LegalPage
      title="User Data Deletion"
      description="You can request deletion of information associated with your ZENTRIX AI account or WhatsApp conversations by following the instructions below."
      updated="December 21, 2026"
    >
      <h2>1. How to submit a request</h2>
      <p>
        Send an email to{" "}
        <a href="mailto:bizstarter.support@gmail.com">
          bizstarter.support@gmail.com
        </a>{" "}
        with the subject line{" "}
        <strong>ZENTRIX AI — Data Deletion Request</strong>.
      </p>
      <p>
        In your request, include only the information needed to identify the
        data:
      </p>
      <ul>
        <li>
          For a website account: the email address associated with the account.
        </li>
        <li>
          For WhatsApp: the phone number used to message ZENTRIX AI, including
          its country code.
        </li>
        <li>
          Whether you are requesting deletion of website account data, WhatsApp
          conversation data, or both.
        </li>
      </ul>
      <p>
        Never email us your password, verification code, access token or
        payment-card information.
      </p>

      <h2>2. What may be deleted</h2>
      <p>
        After verifying your request, we will review and delete or de-identify
        eligible information associated with the account or WhatsApp
        identifier, which may include profile information, conversation
        messages and related service records under our control.
      </p>

      <h2>3. Verification and processing</h2>
      <p>
        We may ask for additional information reasonably necessary to verify
        that you control the account or phone number. We aim to respond to
        verified requests within 30 days. If a request is complex or the law
        permits a longer period, we will explain the delay.
      </p>

      <h2>4. Information we may need to retain</h2>
      <p>
        We may retain limited information where necessary to comply with law,
        resolve disputes, enforce agreements, maintain security or establish
        that a deletion request was handled. Retained information will be
        limited to the applicable purpose and handled under our Privacy Policy.
      </p>

      <h2>5. WhatsApp-specific information</h2>
      <p>
        Blocking the WhatsApp number, deleting a chat from your device or
        stopping messages does not itself delete records already held by
        ZENTRIX AI. Submit an email request using the WhatsApp phone number
        associated with the conversation if you want us to review those records.
      </p>

      <h2>6. Confirmation</h2>
      <p>
        We will use the email address you provide to communicate about the
        request and confirm when the review is complete, subject to applicable
        legal and security requirements.
      </p>

      <h2>7. Contact</h2>
      <p>
        Submit deletion requests and related questions to{" "}
        <a href="mailto:bizstarter.support@gmail.com">
          bizstarter.support@gmail.com
        </a>.
      </p>
    </LegalPage>
  );
}
