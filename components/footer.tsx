import { TbBrandInstagramFilled } from 'react-icons/tb';
import { FaYoutube } from 'react-icons/fa';
import { contactLinks } from '@/lib/data';

export function Footer() {
  const links = [
    {
      href: '/',
      label: 'Home',
    },
    {
      href: '#',
      label: 'Register Here',
    },
    {
      href: '#',
      label: 'Contact Us',
      target: '',
    },
  ];

  const smLinks = [
    {
      icon: <FaYoutube />,
      href: contactLinks.youtube,
    },
    {
      icon: <TbBrandInstagramFilled />,
      href: contactLinks.ig,
    },
  ];

  return (
    <footer className="bg-primary text-white">
      <div className="flex flex-wrap flex-col md:flex-row app-spacing-x justify-between items-center py-8 lg:py-6 gap-4 container-xl left-0 right-0 *:flex-1">
        <div className="">
          <p className="opacity-75 font-light text-sm">
            © {new Date().getFullYear()} GRM SOD | All Rights Reserved
          </p>
        </div>

        <ul className="font-normal text-sm opacity-90 flex flex-wrap gap-x-6 lg:gap-10 justify-center">
          {links.map((link) => (
            <li key={link.label} className="my-2">
              <a
                href={link.href}
                target={link.target}
                className="hover:underline transition-all"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex mt-2 lg:mt-0 text-2xl gap-4 w-full justify-center md:justify-end lg:w-fit">
          {smLinks.map((link) => (
            <a key={link.href} href={link.href} target="_blank">
              {link.icon}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
