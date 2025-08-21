import Image from 'next/image';

export function HeroSection() {
  return (
    <section className="relative bg-[#860D09] text-white md-only:min-h-auto sm flex flex-col items-center">
      <div className="px-6">
        <div className="text-2xl text-[1.7rem] md:text-4xl lg:text-5xl xl:text-6xl font-bold mb-4 tracking-widest flex justify-center my-10 md:my-12 lg:my-16 gap-4 md:gap-6 flex-wrap font-anton text-center">
          <h1 className="text-[#F0DCBF]">SCHOOL OF DESTINY </h1>
          <h1 className="text-[#FDC700]">15TH - 21ST DEC 2025</h1>
        </div>
      </div>
      <div className="container-xl max-2xl:px-[5%] mt-4 px-6 flex flex-col justify-end gap-8 md:gap-10 items-center flex-1  md:flex-row md:items-end md:justify-center">
        <div className="md:max-w-[40%]">
          <Image
            alt="SOD Banner - The Call"
            src="/images/sod-flag.webp"
            width={1000}
            height={1000}
            className="max-w-[200px] md:max-w-full"
          />
        </div>

        <div className="flex-1">
          <Image
            src="/images/hero-ministers-image.webp"
            alt="Speakers"
            width={1000}
            height={1000}
            className="object-contain max-w-[260px] sm:max-w-[320px] md:max-w-full"
          />
        </div>
      </div>
    </section>
  );
}
