import { cn } from '@/lib/utils';

interface TextBlockProps {
  title: string;
  body: string;
  align?: 'left' | 'center' | 'right';
  className?: string;
  titleClassName?: string;
  bodyClassName?: string;
}

const TextBox = ({
  title,
  body,
  align = 'left',
  className,
  titleClassName,
  bodyClassName,
}: TextBlockProps) => {
  return (
    <div
      className={cn(
        'w-full h-full flex flex-col justify-start',
        align === 'center' && 'flex-center',
        align === 'right' && 'items-end text-right',
        className,
      )}
    >
      <h2
        className={cn(
          'text-xl sm:text-6xl font-semibold text-white tracking-wide',
          titleClassName,
        )}
      >
        {title}
      </h2>

      <p
        className={cn(
          'mt-3 text-sm sm:text-xl text-white/30 leading-relaxed flex-1',
          bodyClassName,
        )}
      >
        {body}
      </p>
    </div>
  );
};

export default TextBox;
