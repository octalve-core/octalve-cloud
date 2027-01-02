import {pageMetadata} from "@/lib/public-seo";
import {GuideArticle,type GuideContent} from "@/features/cloud/components/GuideArticle";
export const metadata=pageMetadata("/guides/shared-hosting-vs-vps/");
const guide:GuideContent={
  "title": "Shared hosting vs VPS hosting",
  "intro": "Choose hosting based on your workload and management needs, not just the largest storage allowance. A small business website and a custom API often need different infrastructure.",
  "sections": [
    [
      "When shared hosting makes sense",
      "Shared hosting can suit a brochure website, small WordPress website or a new business with modest traffic. The provider manages the underlying environment, while you manage your content and account. Confirm supported software, resource limits and backup terms."
    ],
    [
      "When to choose a VPS",
      "A virtual private server gives you a separate virtual environment and more configuration control. It can suit custom applications, background jobs or workloads that require specific software. Unless the plan includes management, you are responsible for operating system updates, firewall configuration and application security."
    ],
    [
      "Compare the complete recurring cost",
      "Consider the hosting price, domain renewal, backups, email, storage, bandwidth, monitoring and any required management support. Verify the currency and renewal terms before purchase."
    ],
    [
      "Check performance and recovery",
      "Choose a location suited to your users and test the actual application. Review backup frequency and restore procedures. A server being online does not prove that your application is secure or recoverable."
    ],
    [
      "Plan growth and migration",
      "Start with a plan suited to your current needs, then measure resource use. Before moving, back up files and databases, test the destination and plan DNS changes. Avoid deleting the original service until the new site and email are verified."
    ]
  ],
  "links": [
    [
      "Explore web hosting plans",
      "/hosting/"
    ],
    [
      "Explore VPS and cloud servers",
      "/servers/"
    ],
    [
      "Get migration guidance",
      "/migration/"
    ]
  ]
};
export default function Page(){return <GuideArticle guide={guide}/>;}
