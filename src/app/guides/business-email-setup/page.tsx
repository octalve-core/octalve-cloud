import {pageMetadata} from "@/lib/public-seo";
import {GuideArticle,type GuideContent} from "@/features/cloud/components/GuideArticle";
export const metadata=pageMetadata("/guides/business-email-setup/");
const guide:GuideContent={
  "title": "Set up business email on your domain",
  "intro": "Professional email uses a mailbox at your own domain, such as hello@example.com. It requires an active domain, a mailbox provider and accurate DNS records.",
  "sections": [
    [
      "Create the right mailboxes",
      "Choose named accounts for staff and role-based addresses for support or sales. Confirm mailbox quotas, plan renewal costs and whether shared addresses or aliases are supported."
    ],
    [
      "Point MX records to the mail provider",
      "MX records direct inbound messages. Use the exact values provided by your chosen email service; do not guess them. Preserve other DNS records used by your website."
    ],
    [
      "Authenticate outbound mail",
      "Publish the SPF and DKIM values from your mail provider. Avoid multiple independent SPF records at the same name. Set up DMARC reporting, monitor legitimate senders and tighten the policy only after verifying alignment."
    ],
    [
      "Migrate without losing mail",
      "Back up existing mail, create destination mailboxes and copy messages, then test inbound and outbound delivery. Keep the previous service available during DNS propagation and verify important accounts before cancelling."
    ],
    [
      "Keep accounts secure",
      "Use unique passwords and multi-factor authentication where available. Remove unused access, review mail forwarding and protect password recovery addresses. Verify test delivery before announcing the new address."
    ]
  ],
  "links": [
    [
      "Explore business email",
      "/email/"
    ],
    [
      "Check public email DNS",
      "/tools/email-health-check/"
    ],
    [
      "Get migration support",
      "/migration/"
    ]
  ]
};
export default function Page(){return <GuideArticle guide={guide}/>;}
