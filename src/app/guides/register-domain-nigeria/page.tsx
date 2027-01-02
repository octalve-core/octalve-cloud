import {pageMetadata} from "@/lib/public-seo";
import {GuideArticle,type GuideContent} from "@/features/cloud/components/GuideArticle";
export const metadata=pageMetadata("/guides/register-domain-nigeria/");
const guide:GuideContent={
  "title": "How to register a domain in Nigeria",
  "intro": "A domain is your business’s address online. Choose the name and extension before buying hosting, and make sure the account and registrant details belong to your business.",
  "sections": [
    [
      "Choose a suitable extension",
      "A .com is a common international choice. Nigerian extensions such as .ng and .com.ng can identify your connection to Nigeria. Check the specific extension’s eligibility and documentation requirements before ordering."
    ],
    [
      "Compare the first-year and renewal prices",
      "Promotional registration rates can differ from renewals. Compare both published prices, the registration period and transfer fees. Premium names may have a different quote. Check the current offer rather than relying on an old advertised rate."
    ],
    [
      "Check availability and registrant details",
      "Search the exact spelling, including the extension. If the name is available, submit accurate contact and registrant information. An availability result is not a reservation: wait for registration confirmation before announcing the domain."
    ],
    [
      "Connect your domain to hosting and email",
      "DNS connects a domain to your website and email. Use the nameservers provided by your chosen DNS or hosting service. Preserve existing mail records when changing nameservers, then verify site and email resolution."
    ],
    [
      "Protect ownership and plan renewals",
      "Use multi-factor authentication, protect your account recovery details, and enable registrar lock and renewal reminders where supported. Check the expiry date in your account and budget for renewal before it expires."
    ]
  ],
  "links": [
    [
      "Search domain availability",
      "/domains/"
    ],
    [
      "Compare registration and renewal prices",
      "/domains/pricing/"
    ],
    [
      "Read about website hosting",
      "/hosting/"
    ]
  ]
};
export default function Page(){return <GuideArticle guide={guide}/>;}
