import PolicyLayout from "../components/PolicyLayout";

export default function TermsAndConditions() {
  return (
    <PolicyLayout title="Terms & Conditions" relatedPath="/privacy-policy" relatedTitle="Privacy Policy">
      <section>
        <h2>Using QLink</h2>
        <p>These terms apply when you use QLink. The current version lets you try the forms. The controls for generating a working short link, downloading a QR code and signing in are still under development.</p>
      </section>
      <section>
        <h2>Links and content you share</h2>
        <p>Use addresses you are entitled to share. Do not use QLink to impersonate someone, collect credentials deceptively, distribute malware or spam, or share unlawful material. Do not interfere with other people’s access to the service.</p>
      </section>
      <section>
        <h2>Destination websites</h2>
        <p>A destination website is operated by its own publisher. Check the destination before sharing a link or opening a QR code. A QLink label does not mean the destination has been reviewed or endorsed.</p>
      </section>
      <section>
        <h2>Availability</h2>
        <p>Features may change or be temporarily unavailable. Keep the original address for any link you intend to share, especially if you plan to print a QR code.</p>
      </section>
      <section>
        <h2>Privacy and updates</h2>
        <p>The Privacy Policy explains how the current version handles your input. Updated terms will appear on this page with a new revision date.</p>
      </section>
      <section>
        <h2>Report a problem</h2>
        <p>To report abuse or ask about these terms, email <a href="mailto:rakhalpal809@gmail.com">rakhalpal809@gmail.com</a>.</p>
      </section>
    </PolicyLayout>
  );
}
