import Image from "next/image";

const partners = [
  {
    name: "Kemnaker",
    logo: "https://upload.wikimedia.org/wikipedia/commons/5/54/Logo_of_the_Ministry_of_Manpower_of_the_Republic_of_Indonesia.svg",
  },
  {
    name: "Digital Talent Scholarship",
    logo: "https://digitalent.komdigi.go.id/assets/img/digitalent-mobile.png",
  },
  {
    name: "Komdigi",
    logo: "https://upload.wikimedia.org/wikipedia/commons/8/88/Komdigi.svg",
  },
  {
    name: "Diktisaintek Berdampak",
    logo: "https://untidar.ac.id/wp-content/uploads/2025/10/LOGO-DIKTISAINTEK-BERDAMPAK-300x104.png",
  },
];

export default function PartnerMarquee() {
  return (
    <section className="overflow-hidden bg-[#F5C542] py-10 sm:py-12">
      <div className="relative flex overflow-hidden">
        {/* Left Gradient */}
        <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-20 bg-gradient-to-r from-[#F5C542] to-transparent sm:w-36" />

        {/* Right Gradient */}
        <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-20 bg-gradient-to-l from-[#F5C542] to-transparent sm:w-36" />

        {/* Moving Track */}
        <div className="flex w-max animate-marquee items-center hover:[animation-play-state:paused]">
          {[0, 1].map((group) => (
            <div
              key={group}
              aria-hidden={group === 1}
              className="flex shrink-0 items-center gap-16 px-8 sm:gap-28 sm:px-14">
              {partners.map((partner) => (
                <div
                  key={partner.name}
                  className="flex h-20 w-44 shrink-0 items-center justify-center sm:w-56">
                  <Image
                    src={partner.logo}
                    alt={group === 0 ? partner.name : ""}
                    width={180}
                    height={80}
                    unoptimized
                    loading="lazy"
                    className="max-h-16 w-auto max-w-[176px] object-contain opacity-75 transition-all duration-300 hover:scale-110 hover:opacity-100 sm:max-h-[72px] sm:max-w-[216px]"
                  />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
