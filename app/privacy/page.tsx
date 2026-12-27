import type { Metadata } from "next";
import PrivacyClientPage from "./PrivacyClientPage";

export const metadata: Metadata = {
  title: "Privacy Notice | Christian Santarelli",
  description:
    "GDPR privacy notice for seintian.altervista.org: zero third-party resources, zero cookies, local storage inventory, hosting logs, and data subject rights.",
};

export default function PrivacyPage() {
  return <PrivacyClientPage />;
}
