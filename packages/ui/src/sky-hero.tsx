import type { ReactNode } from "react";

export interface SkyHeroProps {
  /** Reading content: it sits on a solid card in front of the sky, never on the sky itself (RNF-18 item 8). */
  children: ReactNode;
}

/** A paper landscape and a solid reading surface (A2). The drawing is decorative. */
export function SkyHero({ children }: SkyHeroProps) {
  return (
    <div className="sky-hero overflow-hidden rounded-3xl border border-[#d8e3d9] bg-[#fffdf6] shadow-[0_22px_45px_-34px_#153629]">
      <div aria-hidden="true" className="sky-hero-art relative h-[clamp(5.75rem,23vw,8.75rem)] overflow-hidden bg-[#17383c]">
        <svg viewBox="0 0 420 145" preserveAspectRatio="xMidYMax slice" className="sky-hero-strip absolute inset-0 size-full">
          <path d="M0 85Q58 48 111 85T235 78T420 69V145H0Z" fill="#315951" />
          <path d="M0 114Q58 85 124 110T246 95T420 105V145H0Z" fill="#5f8270" />
          <path d="M0 133Q91 156 178 123T328 121T420 129V145H0Z" fill="#a3b99c" />
          <circle cx="284" cy="54" r="25" fill="#f3d199" opacity=".18" />
          <circle cx="284" cy="54" r="18" fill="#ffe4aa" />
          <path d="M47 38h.1M124 54h.1M198 31h.1M341 40h.1M376 62h.1" stroke="#d0e6d3" strokeWidth="2" strokeLinecap="round" />
          <path d="M123 145c2-22 10-37 20-51m-10 29c-14-3-22-10-24-20 13 0 21 8 24 20Zm6-13c3-12 13-19 25-19-5 10-13 17-25 19Z" fill="#dce8c9" stroke="#dce8c9" strokeWidth="1.2" />
        </svg>
        <svg viewBox="0 0 520 540" preserveAspectRatio="xMidYMid slice" className="sky-hero-landscape absolute inset-0 hidden size-full">
          <circle cx="315" cy="158" r="91" fill="#ffe4aa" opacity=".06" />
          <circle cx="315" cy="158" r="73" fill="#ffe4aa" opacity=".12" />
          <circle cx="315" cy="158" r="52" fill="#ffe4aa" />
          <path d="M55 112h.1M125 175h.1M190 87h.1M246 199h.1M345 72h.1M416 126h.1M463 181h.1" stroke="#d0e6d3" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M0 282c63-50 150-78 226-18 86 68 194-78 294-22v298H0Z" fill="#315951" />
          <path d="M0 360c70-87 116-67 220-25 100 40 201-85 300-43v248H0Z" fill="#5f8270" />
          <path d="M0 433c116-71 190-31 271-48 111-24 141-2 249-50v205H0Z" fill="#a3b99c" />
          <path d="M0 488c155-92 211-49 343-62 68-7 116-33 177-38v152H0Z" fill="#dce8c9" />
          <path d="M224 540c22-33 75-44 100-68 34-31-123-10-75-44 15-10 44-21 72-29-24 12-44 21-50 28-29 30 158-6 110 49-23 25-60 31-51 64Z" fill="#f8edce" />
          <path d="M127 508c2-23 12-41 25-54m-13 33c-15-4-23-12-25-24 14 0 22 10 25 24Zm8-15c4-13 13-20 27-21-5 12-13 19-27 21Z" fill="#426e57" stroke="#426e57" strokeWidth="2" />
        </svg>
      </div>
      <div className="sky-hero-body flex flex-col gap-4 p-[clamp(1rem,4vw,1.8rem)]">{children}</div>
    </div>
  );
}
