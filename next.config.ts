import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**.amazonaws.com",
      },
      {
        protocol: "https",
        hostname: "**.s3.amazonaws.com",
      },
    ],
  },

  // 301 redirects from old Joomla site (ba-fahrschule.de) to preserve SEO
  async redirects() {
    return [
      // Homepage
      { source: "/index.php", destination: "/", permanent: true },

      // License classes
      { source: "/index.php/fuehrerscheine", destination: "/fuehrerscheine", permanent: true },
      { source: "/index.php/ba-fahrschule/fuehrerscheinklassen", destination: "/fuehrerscheine", permanent: true },
      { source: "/index.php/seminare-kurse", destination: "/fuehrerscheine", permanent: true },

      // Old category-filtered license pages (note: #anchors don't reach the server,
      // but search engines may have indexed these as separate URLs)
      { source: "/fuehrerscheinklassen/pkw", destination: "/fuehrerscheine?category=car", permanent: true },
      { source: "/fuehrerscheinklassen/zweirad", destination: "/fuehrerscheine?category=motorcycle", permanent: true },
      { source: "/fuehrerscheinklassen/lkw", destination: "/fuehrerscheine?category=truck", permanent: true },
      { source: "/fuehrerscheinklassen/bus", destination: "/fuehrerscheine?category=bus", permanent: true },

      // Team / About
      { source: "/index.php/team", destination: "/team", permanent: true },
      { source: "/index.php/ueber-uns", destination: "/team", permanent: true },

      // Contact
      { source: "/index.php/kontakt", destination: "/kontakt", permanent: true },

      // Registration
      { source: "/index.php/ba-fahrschule/online-anmeldung", destination: "/anmeldung", permanent: true },

      // Legal
      { source: "/index.php/impressum", destination: "/impressum", permanent: true },

      // Theory schedule
      { source: "/index.php/rahmenplan-klasse-b", destination: "/theorieplan", permanent: true },

      // Pages with no direct equivalent → homepage
      { source: "/index.php/karriere", destination: "/", permanent: true },
      { source: "/index.php/downloads", destination: "/", permanent: true },
      { source: "/prio1", destination: "/", permanent: true },

      // Old Joomla CMS routes (articles, login)
      { source: "/index.php/component/:path*", destination: "/", permanent: true },
    ];
  },
};

export default withNextIntl(nextConfig);
