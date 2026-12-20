import {
  BRAND_INFO,
  OFFICIAL_CARE_INSTRUCTIONS,
  SOILEE_DISCOUNT_PERCENT,
  SOILEE_PACKAGE_CONTENTS,
  VOL2_DISCOUNT_PERCENT,
  VOL2_PACKAGE_CONTENTS,
  formatPkr,
  getDiscountedPrice,
} from '../data/catalog';

export function CareAndCraftSection() {
  return (
    <section id="care-craft" className="py-14 sm:py-20 bg-[#F3F1EC] border-t border-b border-[#E6E2D8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Brand Heritage & Origin */}
          <div className="lg:col-span-5">
            <img
              src={BRAND_INFO.logoOrnate}
              alt="Almeerah Heritage Crest"
              className="h-20 sm:h-24 w-auto object-contain mb-5"
              referrerPolicy="no-referrer"
            />
            <p className="text-xs font-medium uppercase tracking-widest text-[#57534E]">
              Origin &amp; Craftsmanship
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#18181B] mt-2 leading-tight">
              By City Collection S.I.T.E. Karachi
            </h2>
            <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#57534E]">
              Every Almeerah suite is printed and embroidered with breathable fine lawn suited for
              warm-weather elegance. From the scalloped schiffli boring borders of the Soilee
              Three-Piece series to the crisp geometric and floral prints of Almeerah Premium Vol-02
              in our signature Queen Seal resealable cover, each piece adheres to rigorous textile
              finishing standards.
            </p>
            <p className="mt-4 text-xs font-medium tracking-wider uppercase text-[#18181B]">
              {BRAND_INFO.website} · {BRAND_INFO.manufacturer}
            </p>
          </div>

          {/* Package Contents & Official Care Instructions */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {/* Package Contents */}
            <div className="bg-white border border-[#E6E2D8] rounded-lg p-6">
              <h3 className="font-editorial text-2xl font-semibold text-[#18181B]">
                Package Contents
              </h3>

              <div className="mt-4 space-y-5">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#14453D]">
                    Soilee · Three Piece Embroidered ({SOILEE_DISCOUNT_PERCENT}% Off)
                  </p>
                  <p className="text-xs text-[#57534E] mt-0.5 tabular-nums">
                    <span className="line-through">{formatPkr(4495)}</span>{' '}
                    <span className="font-semibold text-[#18181B]">
                      {formatPkr(getDiscountedPrice(4495, SOILEE_DISCOUNT_PERCENT))}
                    </span>
                  </p>
                  <ul className="mt-2 space-y-1.5 text-sm text-[#57534E]">
                    {SOILEE_PACKAGE_CONTENTS.map((item) => (
                      <li key={item} className="leading-snug">
                        · {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-[#E6E2D8]">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#14453D]">
                    Almeerah 2-Piece Vol-02 ({VOL2_DISCOUNT_PERCENT}% Off)
                  </p>
                  <p className="text-xs text-[#57534E] mt-0.5 tabular-nums">
                    <span className="line-through">{formatPkr(2495)}</span>{' '}
                    <span className="font-semibold text-[#18181B]">
                      {formatPkr(getDiscountedPrice(2495, VOL2_DISCOUNT_PERCENT))}
                    </span>
                  </p>
                  <ul className="mt-2 space-y-1.5 text-sm text-[#57534E]">
                    {VOL2_PACKAGE_CONTENTS.map((item) => (
                      <li key={item} className="leading-snug">
                        · {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Official Care Instructions */}
            <div className="bg-white border border-[#E6E2D8] rounded-lg p-6">
              <h3 className="font-editorial text-2xl font-semibold text-[#18181B]">
                Care Instructions
              </h3>
              <p className="mt-1.5 text-xs text-[#57534E]">
                Official garment care guidelines for embroidered and printed lawn:
              </p>

              <ol className="mt-4 space-y-2.5 text-sm text-[#18181B]">
                {OFFICIAL_CARE_INSTRUCTIONS.map((rule, index) => (
                  <li key={rule} className="flex items-start gap-2.5 leading-snug">
                    <span className="text-xs font-semibold text-[#14453D] tabular-nums mt-0.5">
                      0{index + 1}.
                    </span>
                    <span className="text-[#57534E]">{rule}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
