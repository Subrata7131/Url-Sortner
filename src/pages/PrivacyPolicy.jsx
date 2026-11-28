import PolicyLayout from "../components/PolicyLayout";

export default function PrivacyPolicy() {
  return (
    <PolicyLayout title="Privacy Policy" relatedPath="/terms-and-conditions" relatedTitle="Terms & Conditions">
      <section>
        <h2>Addresses you enter</h2>
        <p>When you type an address in the short-link form, QLink holds it in the page and prints it to your browser’s developer console as you type. The QR form also accepts text in your browser. In this version, neither form sends that text to a QLink server or saves it in a database. Avoid entering private invitation links, password-reset links or other addresses that contain secrets.</p>
      </section>
      <section>
        <h2>Accounts and tracking</h2>
        <p>The Login button does not currently connect to Google. QLink does not receive a Google profile or email address. The app itself does not set analytics cookies, load advertising trackers or keep a history of the addresses you enter.</p>
      </section>
      <section>
        <h2>Website delivery</h2>
        <p>To load QLink, your browser requests files from the service hosting this website. The host can receive ordinary connection details, such as your IP address, the requested page and the time of the request. Any access logs and their retention depend on the host’s settings.</p>
      </section>
      <section>
        <h2>Clearing your input</h2>
        <p>You can erase the text from either form. Earlier entries from the short-link form may still appear in the developer console. Use the console’s clear command to remove those entries from view on your device.</p>
      </section>
      <section>
        <h2>Changes to this policy</h2>
        <p>This policy describes the version of QLink available here. Check the revision date when you return, particularly if account sign-in or saved links become available.</p>
      </section>
      <section>
        <h2>Privacy questions</h2>
        <p>For questions about how QLink handles your information, email <a href="mailto:rakhalpal809@gmail.com">rakhalpal809@gmail.com</a>.</p>
      </section>
    </PolicyLayout>
  );
}
