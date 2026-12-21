
import type { Metadata } from "next";
import LegalPage from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Terms of Service | ZENTRIX AI",
  description: "Terms governing access to and use of ZENTRIX AI.",
};

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of Service"
      description="These terms govern your access to and use of the ZENTRIX AI website, AI tools and related messaging services."
      updated="December 21, 2026"
    >
      <h2>1. About these terms</h2>
      <p>
        ZENTRIX AI is operated by Ayanfe Innovation Labs Limited. By accessing
        or using the service, you agree to these Terms of Service. If you do
        not agree, do not use the service.
      </p>

      <h2>2. Eligibility and accounts</h2>
      <p>
        You must be legally able to accept these terms and provide accurate
        information when creating an account. You are responsible for
        safeguarding your sign-in credentials and for activity carried out
        through your account. Notify us promptly if you suspect unauthorised
        access.
      </p>

      <h2>3. Permitted use</h2>
      <p>
        You may use ZENTRIX AI for lawful personal, educational and
        professional purposes. You must not:
      </p>
      <ul>
        <li>Use the service to violate laws, regulations or another person&apos;s rights.</li>
        <li>Attempt to gain unauthorised access to accounts, systems or data.</li>
        <li>Distribute malware, conduct fraud, threaten others or facilitate harm.</li>
        <li>Interfere with service operation, security or availability.</li>
        <li>Use automated methods to overload, scrape or abuse the service without permission.</li>
        <li>Submit content you do not have the right to use or share.</li>
      </ul>

      <h2>4. AI-generated content</h2>
      <p>
        ZENTRIX AI uses automated systems to generate responses. Outputs may
        be inaccurate, outdated, biased or incomplete and may not be unique.
        You are responsible for reviewing outputs before relying on, publishing
        or acting on them.
      </p>
      <p>
        The service does not provide professional medical, legal, financial or
        other regulated advice. Seek an appropriately qualified professional
        for decisions requiring such advice.
      </p>

      <h2>5. Your content</h2>
      <p>
        You retain rights you already hold in content you submit. You give us
        permission to process that content as needed to provide, secure and
        maintain the features you use, including sending it to configured
        infrastructure and AI providers. You are responsible for ensuring that
        your submissions are lawful and that you have the necessary rights.
      </p>

      <h2>6. Third-party services</h2>
      <p>
        Some features rely on third-party services, including hosting,
        authentication, database, AI and messaging providers. Their services
        may be governed by separate terms and policies. We are not responsible
        for third-party services that we do not control.
      </p>

      <h2>7. Availability and changes</h2>
      <p>
        We may add, change, suspend or discontinue features to maintain or
        improve the service. We do not guarantee uninterrupted availability,
        error-free operation or that every feature will remain available.
      </p>

      <h2>8. Intellectual property</h2>
      <p>
        ZENTRIX AI&apos;s name, branding, software and service materials are owned
        by or licensed to Ayanfe Innovation Labs Limited, except for third-party
        materials and user content. These terms do not transfer ownership of
        those rights to you.
      </p>

      <h2>9. Disclaimer and limitation</h2>
      <p>
        To the extent permitted by applicable law, the service is provided
        &quot;as is&quot; and &quot;as available&quot; without warranties that cannot lawfully be
        excluded. To the extent permitted by law, Ayanfe Innovation Labs
        Limited will not be liable for indirect, incidental, special or
        consequential loss arising from use of the service. Nothing in these
        terms excludes liability that cannot legally be excluded.
      </p>

      <h2>10. Suspension or termination</h2>
      <p>
        We may restrict or suspend access where reasonably necessary to protect
        the service, users or third parties, address misuse, comply with law or
        enforce these terms. You may stop using the service at any time.
      </p>

      <h2>11. Privacy and deletion</h2>
      <p>
        Our handling of personal information is explained in the{" "}
        <a href="/privacy">Privacy Policy</a>. To request deletion, follow the
        instructions on our <a href="/data-deletion">Data Deletion</a> page.
      </p>

      <h2>12. Governing law</h2>
      <p>
        These terms are governed by the laws of the Federal Republic of
        Nigeria, subject to any mandatory consumer protections that apply to
        you.
      </p>

      <h2>13. Changes to these terms</h2>
      <p>
        We may revise these terms as the service evolves. Updated terms will be
        published on this page with a revised effective date. Continued use
        after an update takes effect means you accept the revised terms, to
        the extent permitted by law.
      </p>

      <h2>14. Contact</h2>
      <p>
        Questions about these terms can be sent to{" "}
        <a href="mailto:bizstarter.support@gmail.com">bizstarter.support@gmail.com</a>.
      </p>
    </LegalPage>
  );
}
