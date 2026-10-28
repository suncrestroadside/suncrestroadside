import Script from "next/script";

// Google tag (GA4 / Google Ads). Renders nothing until NEXT_PUBLIC_GA_ID is set.
// Ad storage stays denied by default; analytics only.
export default function GoogleTag() {
  const id = process.env.NEXT_PUBLIC_GA_ID;
  if (!id || !/^(G|AW)-[A-Z0-9]+$/.test(id)) return null;
  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${id}`} strategy="afterInteractive" />
      <Script id="gtag-init" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}
gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'granted'});
gtag('js',new Date());gtag('config','${id}');`}
      </Script>
    </>
  );
}
