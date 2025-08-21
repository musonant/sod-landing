import { FiArrowRight } from 'react-icons/fi';
import Countdown from '@/components/countdown';
import { eventRegistrationLink, eventStartDate } from '@/lib/data';

export function CountdownSection() {
  return (
    <section>
      <div className="container-xl app-spacing-x">
        <div className="bg-[#860D09] my-12 lg:my-16 bg-gradient-to-r from-[#860D09] via-[#A3120B] to-[#FDA529] px-6 md:px-10 py-7 md:py-10 rounded-lg text-white">
          <div className="flex flex-col lg:flex-row gap-10 md:items-center">
            <div className="flex-1">
              <p className="text-center lg:text-left font-anton tracking-wide text-2xl md:text-3xl lg:text-4xl uppercase lg:max-w-[420px] leading-[1.4]">
                Countdown Every Second Until SOD
              </p>

              <a
                href={eventRegistrationLink}
                target="_blank"
                className="inline-block"
              >
                <button className="mx-auto lg:mx-0 flex justify-center items-center bg-white rounded-md px-4 py-2 gap-2 text-black mt-5 group cursor-pointer transition-all">
                  <span className="font-medium">Register Here</span>

                  <div className="group-hover:translate-x-1 transition-all duration-300">
                    <FiArrowRight className="mt-[1px] text-[1.1rem]" />
                  </div>
                </button>
              </a>
            </div>

            <div className="font-anton tracking-wider">
              <Countdown targetDate={eventStartDate} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
