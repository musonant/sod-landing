import { Button } from '@/components/ui/button';
import Image from 'next/image';

export function Header() {
  const links = [
    {
      href: '#',
      label: 'Home',
    },
    {
      href: '#',
      label: 'Ministries',
    },
    {
      href: '#',
      label: 'Experience',
    },
  ];

  return (
    <header className="bg-[#860D09] text-white py-4 border-b border-b-[#F2F2F229]">
      <div className="container-xl app-spacing-x flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Image src="/logo.svg" width={40} height={30} alt="logo" />

          <span
            className={`inline-block text-[0.6rem] font-semibold leading-[1.1] tracking-wider transition duration-300`}
          >
            GLORY REALMS <br />
            MINISTRIES
          </span>
        </div>

        <nav className="hidden md:flex items-center space-x-8">
          {links.map((link) => (
            <a
              href={link.href}
              key={link.label}
              className="hover:text-yellow-400 transition-colors uppercase tracking-wider duration-300"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <Button className="bg-[#FDC700] cursor-pointer hover:bg-[#fdc600dc] text-black font-medium tracking-wider">
          REGISTER HERE
        </Button>
      </div>
    </header>
  );
}
