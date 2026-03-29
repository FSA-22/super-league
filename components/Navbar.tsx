'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { navLinks } from '@/constants';
import Image from 'next/image';

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        'w-full max-w-7xl fixed top-0 left-0 z-50 transition-all text-white duration-300',
        scrolled ? ' backdrop-blur-md shadow-sm' : 'bg-transparent',
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link
            href="/"
            className="text-xl font-semibold tracking-tight text-white"
          >
            <Image
              width={80}
              height={80}
              alt="app-logo"
              src={'/icons/logo.svg'}
            />
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map(({ name, href }) => {
              const isActive = pathname === href;

              return (
                <Link
                  key={name}
                  href={href}
                  className={cn(
                    'relative text-sm sm:text-lg font-medium text-white transition-colors duration-200',
                    isActive ? 'text-white' : 'text-white hover:text-gray-600',
                  )}
                >
                  {name}

                  {/* underline */}
                  <span
                    className={cn(
                      'absolute left-0 -bottom-1 h-0.5 bg-gray-900 transition-all duration-300',
                      isActive ? 'w-full' : 'w-0 group-hover:w-full',
                    )}
                  />
                </Link>
              );
            })}
          </div>

          {/* Mobile Toggle */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={cn(
          'md:hidden overflow-hidden transition-all duration-300',
          open ? 'max-h-80 opacity-100' : 'max-h-0 opacity-0',
        )}
      >
        <div className="px-4 pb-4 flex flex-col gap-4 bg-dark1 border-t border-gray-100">
          {navLinks.map(({ name, href }) => {
            const isActive = pathname === href;

            return (
              <Link
                key={name}
                href={href}
                onClick={() => setOpen(false)}
                className={cn(
                  'text-base font-medium transition',
                  isActive ? 'text-white' : 'text-gray-400 hover:text-gray-600',
                )}
              >
                {name}
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
};
export default Navbar;
