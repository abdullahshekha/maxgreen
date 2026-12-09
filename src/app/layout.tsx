import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import SurveyPopup from "@/components/SurveyPopup";
import WhatsappButton from "@/components/WhatsappButton";
import AttributionTracker from "@/components/AttributionTracker";
import { GOOGLE_ADS_ID, GA4_ID, CLARITY_PROJECT_ID, META_PIXEL_ID, OPENAI_PIXEL_ID } from "@/lib/gtag";

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
  weight: ["400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.maxgreenenergy.com.pk"),
  title: "Best Solar Company in Pakistan | MaxGreen Energy",
  description:
    "Best solar company in Pakistan: 9+ years, 2,100+ projects. NEPRA-compliant solar systems for homes and businesses in Karachi, Lahore & Islamabad.",
  keywords: [
    "solar company Pakistan",
    "solar panels Karachi",
    "solar installation Lahore",
    "residential solar Pakistan",
    "commercial solar Pakistan",
    "net metering Pakistan",
    "MaxGreen Energy",
    "best solar company DHA",
  ],
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: "/images/maxgreen-favicon.png",
    shortcut: "/images/maxgreen-favicon.png",
    apple: "/images/maxgreen-favicon.png",
  },
  openGraph: {
    title: "MaxGreen Energy — Top Rated Solar Company Across Pakistan",
    description:
      "9+ years, 2100+ projects. Custom NEPRA-compliant solar systems making your electricity bills drop to ZERO.",
    url: "https://www.maxgreenenergy.com.pk",
    siteName: "MaxGreen Energy",
    images: [
      {
        url: "/images/maxgreen-favicon.png",
        width: 1200,
        height: 1200,
        alt: "MaxGreen Energy",
      },
    ],
    locale: "en_PK",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "MaxGreen Energy — Top Rated Solar Company Across Pakistan",
    description:
      "9+ years, 2100+ projects. Custom NEPRA-compliant solar systems for homes and businesses.",
    images: ["/images/maxgreen-favicon.png"],
  },
  robots: "index, follow",
};

const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": ["LocalBusiness", "HomeAndConstructionBusiness"],
  "@id": "https://www.maxgreenenergy.com.pk/#organization",
  name: "MaxGreen Energy",
  legalName: "MaxGreen Energy (Pvt.) Ltd.",
  description:
    "Solar energy company in Pakistan: NEPRA-compliant solar systems for homes, businesses and industry in Karachi, Lahore and Islamabad, plus solar geysers.",
  logo: "https://www.maxgreenenergy.com.pk/images/MaxGreen-logo.png",
  knowsAbout: [
    "Solar panel installation",
    "On-grid, hybrid and off-grid solar systems",
    "NEPRA net metering",
    "Solar inverters and batteries",
    "Solar water geysers",
    "Commercial and industrial solar",
  ],
  image: "https://www.maxgreenenergy.com.pk/images/maxgreen-favicon.png",
  url: "https://www.maxgreenenergy.com.pk",
  telephone: "+92-300-0341048",
  email: "sales@maxgreenenergy.com.pk",
  areaServed: ["Karachi", "Lahore", "Islamabad", "Pakistan"],
  geo: {
    "@type": "GeoCoordinates",
    latitude: 24.7931963,
    longitude: 67.0679557,
  },
  hasMap:
    "https://www.google.com/maps/place/MaxGreen+Energy+(Pvt.)+Ltd./@24.7931963,67.0679557,17z/data=!3m1!4b1!4m6!3m5!1s0x3eb33f746afe5585:0x7526c738319786b0!8m2!3d24.7931963!4d67.0679557!16s%2Fg%2F11nxpb6869",
  address: [
    {
      "@type": "PostalAddress",
      streetAddress: "Building no. 402, 44-C, Lane 5, Bukhari Commercial, Phase 6, DHA",
      addressLocality: "Karachi",
      addressCountry: "PK",
    },
    {
      "@type": "PostalAddress",
      streetAddress: "Building no. 101, Fairways Commercial, Phase 6, Defence Raya Golf Resort, Sector M, DHA",
      addressLocality: "Lahore",
      addressCountry: "PK",
    },
  ],
  sameAs: [
    "https://www.facebook.com/share/18smy6akyA/?mibextid=wwXIfr",
    "https://www.instagram.com/maxgreenenergypakistan?igsh=dHJtc2VzeTE5c2Fs",
    "https://www.linkedin.com/company/maxenergypakistan/",
    "https://www.google.com/maps/place/MaxGreen+Energy+(Pvt.)+Ltd./@24.7931963,67.0679557,17z/data=!3m1!4b1!4m6!3m5!1s0x3eb33f746afe5585:0x7526c738319786b0!8m2!3d24.7931963!4d67.0679557!16s%2Fg%2F11nxpb6869",
  ],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "5.0",
    reviewCount: "44",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={montserrat.variable}>
      <body className="antialiased font-montserrat">
        <AttributionTracker />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
        />
        {/* Google tag (gtag.js) — powers GA4 analytics and Google Ads conversion tracking */}
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA4_ID}`}
          strategy="lazyOnload"
        />
        <Script id="google-gtag-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${GA4_ID}');
            gtag('config', '${GOOGLE_ADS_ID}');
          `}
        </Script>

        {/* Microsoft Clarity — session recordings and heatmaps */}
        <Script id="microsoft-clarity" strategy="lazyOnload">
          {`
            (function(c,l,a,r,i,t,y){
              c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
              t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
              y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
            })(window, document, "clarity", "script", "${CLARITY_PROJECT_ID}");
          `}
        </Script>

        {/* Meta Pixel — base code, fires PageView on every page */}
        <Script id="meta-pixel" strategy="afterInteractive">
          {`
            !function(f,b,e,v,n,t,s)
            {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
            n.callMethod.apply(n,arguments):n.queue.push(arguments)};
            if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
            n.queue=[];
            /* fbevents.js (~1 s of main-thread work) is injected on the visitor's
               first interaction; init/PageView/Lead/Contact calls queue until then. */
            var load=function(){
              ['scroll','pointerdown','keydown','touchstart'].forEach(function(ev){
                f.removeEventListener(ev,load)});
              t=b.createElement(e);t.async=!0;t.src=v;
              s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)};
            ['scroll','pointerdown','keydown','touchstart'].forEach(function(ev){
              f.addEventListener(ev,load,{once:!0,passive:!0})})}(window,document,'script',
            'https://connect.facebook.net/en_US/fbevents.js');
            fbq('init', '${META_PIXEL_ID}');
            fbq('track', 'PageView');
          `}
        </Script>
        <noscript>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            height="1"
            width="1"
            style={{ display: "none" }}
            alt=""
            src={`https://www.facebook.com/tr?id=${META_PIXEL_ID}&ev=PageView&noscript=1`}
          />
        </noscript>

        {/* ChatGPT Ads pixel (OpenAI) — base code; the form-submit event fires from trackConversion() */}
        <Script id="openai-pixel" strategy="afterInteractive">
          {`
            !function(w,d,s,u){
              if(w.oaiq)return;
              var q=function(){q.q.push(arguments)};
              q.q=[];w.oaiq=q;
              var j=d.createElement(s);j.async=1;j.src=u;
              var f=d.getElementsByTagName(s)[0];
              f.parentNode.insertBefore(j,f);
            }(window,document,"script","https://bzrcdn.openai.com/sdk/oaiq.min.js");
            oaiq("init",{pixelId:"${OPENAI_PIXEL_ID}",debug:true});
          `}
        </Script>

        {children}

        {/* Survey Popup — shows after 5 seconds */}
        <SurveyPopup />

        {/* WhatsApp Floating Button */}
        <WhatsappButton />
      </body>
    </html>
  );
}
