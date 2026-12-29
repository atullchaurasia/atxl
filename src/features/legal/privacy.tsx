import { appConfig } from "root/project.config";
import { LegalPage } from "./layout";

const email = appConfig.emails[0];

export default function PrivacyPolicyPage() {
  return (
    <LegalPage title="privacy." description="What this site collects, and why.">
      <p>This site has no analytics, no ads and no tracking cookies.</p>
      <h2>What stays in your browser</h2>
      <p>Your theme and accent color are saved in your browser so the site looks the same next time.</p>
      <h2>Other services</h2>
      <p>Images on some pages load from GitHub, which receives your IP address when they load.</p>
      <h2>Email</h2>
      <p>
        If you write to me, I use your message only to reply. To have it deleted, email{" "}
        <a href={`mailto:${email}`}>{email}</a>.
      </p>
    </LegalPage>
  );
}
