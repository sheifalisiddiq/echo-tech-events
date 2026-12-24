import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

const photos = [
  "/why-echo-brand.png",
  "/why-echo-technology.png",
  "/why-echo-delivery.png",
  "/why-echo-visibility.png",
  "/why-echo-support.png",
];
const kickers = ["Brand", "Technology", "Delivery", "Visibility", "Support"];

/** Numbered index list of reasons to choose ECHO. Row thumbnails show on small screens only. */
export function WhyStack({ values }: { values: readonly (readonly [string, string])[] }) {
  return (
    <div className="why2-index">
      {values.map(([title, body], i) => (
        <div
          className="why2-row"
          key={title}
          tabIndex={0}
        >
          <span className="why2-row-num">0{i + 1}</span>
          <div className="why2-row-main">
            <span className="why2-row-thumb" aria-hidden="true"><Image src={photos[i % photos.length]} alt="" fill sizes="64px" /></span>
            <div>
              <h3>{title}</h3>
              <p>{body}</p>
            </div>
          </div>
          <span className="why2-row-kicker">{kickers[i % kickers.length]}</span>
          <span className="why2-row-arrow" aria-hidden="true"><ArrowUpRight /></span>
        </div>
      ))}
    </div>
  );
}
