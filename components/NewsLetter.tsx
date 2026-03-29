'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import TextBox from './shared/TextBox';

interface NewsletterProps {
  title?: string;
  subtitle?: string;
  placeholder?: string;
  buttonText?: string;
  onSubmit?: (email: string) => void;
  className?: string;
}

const Newsletter = ({
  title = 'Join the Early Alpha',
  subtitle = 'Be the first to get updates, access, and exclusive drops.',
  placeholder = 'Sign up now',
  buttonText = 'Get early Alpha',
  onSubmit,
  className,
}: NewsletterProps) => {
  const [email, setEmail] = useState('');

  const handleSubmit = () => {
    if (!email) return;
    onSubmit?.(email);
    setEmail('');
  };

  return (
    <section
      className={cn(
        'w-full bg-linear-to-r from-secondary to-primary1 p-6 sm:p-8 md:p-10 text-white',
        className,
      )}
    >
      <div className="max-w-3xl mx-auto flex flex-col items-center text-center">
        {/* Text */}
        <div className="space-y-1 flex-center w-fit">
          <TextBox
            title={title}
            body={subtitle}
            titleClassName="sm:w-3xl sm:text-4xl"
            bodyClassName=" font-light w-fit sm:w-lg  text-white mx-auto"
          />
        </div>

        {/* Input + Button */}
        <div className="mt-4 w-md flex-center flex-col sm:flex-row gap-4">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={placeholder}
            className="max-w-md h-10 px-4 text-sm mx-auto text-primary1 placeholder:text-gray-400 focus:outline-none bg-white focus:ring-2 focus:ring-white/70"
          />

          <Button
            onClick={handleSubmit}
            className="max-w-xl bg-primary1 rounded-none py-5 font-medium sm:w-auto"
          >
            {buttonText}
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;
