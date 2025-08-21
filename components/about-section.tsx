import Image from 'next/image';
import { Button } from '@/components/ui/button';

export function AboutSection() {
  return (
    <section className="py-20 bg-[#F8F7F8]">
      <div className="container-xl app-spacing-x px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-stretch">
          <div className="flex gap-4 md:gap-6 items-stretch">
            <div className="py-4">
              <Image
                src="/images/about-img-1.jpg"
                alt="Speaker worshiping"
                width={250}
                height={300}
                className="rounded-lg object-cover bg-gray-200 h-full w-full"
              />
            </div>
            <div>
              <Image
                src="/images/about-img-2.jpg"
                alt="Speakers photo"
                width={250}
                height={300}
                className="rounded-lg object-cover bg-gray-200 h-full w-full"
              />
            </div>
          </div>

          <div className="space-y-6 py-4">
            <h2 className="h1-title">SOD 2025 - THE CALL</h2>
            <p className=" leading-relaxed">
              SOD, or School of Destiny, is our annual convention, a time for
              seeking God's face and preparing for the upcoming year. It's a
              life-changing retreat where God always shows up, bringing
              remarkable testimonies.
            </p>
            <p className=" leading-relaxed">
              This year's theme is 'THE CALL', featuring our Lead Pastors and
              anointed ministers. Join us from December 15th to 21st, 2025, for
              a life-changing encounter. Don't miss this powerful way to end the
              year.
            </p>
            <div className="flex space-x-4">
              <Button
                variant="outline"
                // className="bg-[#860D09] hover:bg-red-800 text-white px-8"
              >
                Read More
              </Button>
              <Button
              // variant="outline"
              // className="border-red-900 text-red-900 hover:bg-red-50 px-8 bg-transparent"
              >
                Register Here
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
