const ICONS: Record<string, string> = {
  "Next.js": "/brand/stack/nextjs.svg",
  React: "/brand/stack/react.svg",
  WordPress: "/brand/stack/wordpress.svg",
  Shopify: "/brand/stack/shopify.svg",
  TypeScript: "/brand/stack/typescript.svg",
  "React Native": "/brand/stack/react.svg",
  "Node.js": "/brand/stack/nodedotjs.svg",
  WooCommerce: "/brand/stack/woocommerce.svg",
  "Meta Ads": "/brand/stack/meta.svg",
  "Google Ads": "/brand/stack/googleads.svg",
  Mailchimp: "/brand/stack/mailchimp.svg",
  Ahrefs: "/brand/stack/ahrefs.svg",
  Semrush: "/brand/stack/semrush.svg",
};

export default function TechPill({
  name,
  className = "rounded-full border border-outline/40 bg-white px-4 py-2 text-sm font-semibold text-[#475569]",
}: {
  name: string;
  className?: string;
}) {
  const src = ICONS[name];

  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      {src ? (
        <img src={src} alt="" width={18} height={18} className="h-[18px] w-[18px] object-contain" />
      ) : null}
      {name}
    </span>
  );
}
