'use client';

import Image from 'next/image';

const Footer = () => {
  return (
    <footer className="w-full mx-auto">
      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 w-full text-white/20">
        <div className="flex flex-col gap-4">
          {/* Logo */}
          <Image
            src={'/icons/logo.svg'}
            alt="Logo"
            width={140}
            height={40}
            className="object-contain"
          />

          {/* Text */}
          <p className="text-sm text-white/20 max-w-md leading-relaxed">
            Join the Ranks of Visionary Collectors and Own a Piece of History
          </p>

          {/* Social Icons */}
          <div className="flex items-center gap-4 mt-2">
            <div className=" bg-white/20 p-2 rounded-full">
              <Image
                src={'/icons/discord.svg'}
                alt={'Icon'}
                width={15}
                height={15}
                className="object-contain"
              />
            </div>
            <div className=" bg-white/20 p-2 rounded-full">
              <Image
                src={'/icons/x.svg'}
                alt={'Icon'}
                width={15}
                height={15}
                className="object-contain"
              />
            </div>
            <div className=" bg-white/20 p-2 rounded-full">
              <Image
                src={'/icons/send.svg'}
                alt={'Icon'}
                width={15}
                height={15}
                className="object-contain"
              />
            </div>
          </div>
        </div>

        {/* Company */}
        <div>
          <h4 className="text-md font-semibold text-white mb-4">Company</h4>
          <ul className="space-y-3 text-sm">
            <li className="hover:text-white transition cursor-pointer">
              Services
            </li>
            <li className="hover:text-white transition cursor-pointer">
              About Us
            </li>
            <li className="hover:text-white transition cursor-pointer">
              Support
            </li>
            <li className="hover:text-white transition cursor-pointer">
              Contact Us
            </li>
          </ul>
        </div>

        {/* Legal */}
        <div>
          <h4 className="text-md font-semibold text-white mb-4">Legal</h4>
          <ul className="space-y-3 text-sm">
            <li className="hover:text-white transition cursor-pointer">
              Privacy Policy
            </li>
            <li className="hover:text-white transition cursor-pointer">
              Terms & Conditions
            </li>
          </ul>
        </div>

        {/* Location */}
        <div>
          <h4 className="text-md font-semibold text-white mb-4">Location</h4>
          <ul className="space-y-3 text-sm">
            <li className="hover:text-white transition cursor-pointer">
              Nigeria
            </li>
            <li className="hover:text-white transition cursor-pointer">
              United States
            </li>
          </ul>
        </div>
      </div>
      {/* Bottom */}
      <div className="mt-10 w-full mx-auto pt-6 border-t border-[#FFFFFF1A] flex-center flex-col sm:flex-row items-center justify-between gap-4 text-sm text-gray-500">
        <p className="flex-center  w-full items-center gap-1">
          © {new Date().getFullYear()} Extricator. All rights reserved.
        </p>
      </div>
    </footer>
  );
};
export default Footer;
