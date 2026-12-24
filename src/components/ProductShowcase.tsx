import Image from "next/image";

type Showcase = {
  browser: string;
  phone: string;
  label: { en: string; vi: string };
};

const showcases: Record<string, Showcase> = {
  lamom: {
    browser: "/images/projects/lamom/web-home.jpg",
    phone: "/images/projects/lamom/app-home.jpg",
    label: { en: "LaMom website and iPhone app home screen", vi: "Website LaMom và màn hình chính ứng dụng iPhone" },
  },
  lensan: {
    browser: "/images/projects/lensan/web-home.png",
    phone: "/images/projects/lensan/02-find-courts.jpg",
    label: { en: "Lensan website and court-finding app preview", vi: "Giao diện web Lensan và bản xem trước ứng dụng tìm sân" },
  },
};

export const hasShowcase = (projectId: string) => projectId in showcases;

type ProductShowcaseProps = {
  projectId: string;
  locale: "en" | "vi";
  decorative?: boolean;
  priority?: boolean;
};

export function ProductShowcase({ projectId, locale, decorative = false, priority = false }: ProductShowcaseProps) {
  const { browser, phone, label } = showcases[projectId];
  return (
    <div
      className={`product-showcase product-showcase--${projectId}`}
      role={decorative ? undefined : "img"}
      aria-hidden={decorative || undefined}
      aria-label={decorative ? undefined : label[locale]}
    >
      <div className="product-showcase__browser">
        <Image src={browser} alt="" fill priority={priority} sizes="(max-width: 700px) 90vw, 75vw" />
      </div>
      <div className="product-showcase__phone">
        <Image src={phone} alt="" fill sizes="(max-width: 700px) 35vw, 25vw" />
      </div>
    </div>
  );
}
