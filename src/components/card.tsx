import type { ReactNode } from 'react';

type CardProps = {
  title: ReactNode;
  subheadings: [ReactNode, ReactNode?];
  link?: string;
  linkText?: string;
  media?: ReactNode;
  condensed?: boolean;
  skipReveal?: boolean;
  children: ReactNode;
};

// A bordered card for one job or project.
// - subheadings: one or two lines under the title; the second is shown smaller and in italics.
// - link: optional; adds a link button (beside the title on desktop, under the bullets on mobile).
// - linkText: optional; label for the link button (defaults to "Learn More").
// - media: optional; visual media (e.g. screenshots or GIFs) shown below the bullet points.
// - condensed: optional; smoothly collapses the card from the bottom down to just the title row.
// - skipReveal: optional; disables the scroll-reveal animation so off-screen cards don't animate in when collapsing.
// - children: the <li> bullet points.
export default function Card({
  title,
  subheadings: [subheading, italicSubheading],
  link,
  linkText = 'Learn More',
  media,
  condensed = false,
  skipReveal = false,
  children,
}: CardProps) {
  return (
    <div className={`flex flex-col border-2 border-bright-blue rounded-lg p-5 ${skipReveal ? '' : 'reveal reveal-left'}`}>
      <div className='flex flex-row justify-between items-center sm:gap-4'>
        <h3 className='font-sans text-4xl text-deep-blue font-semibold'>{title}</h3>
        {link && <a href={link} className='hidden sm:block px-4 py-2 font-serif text-xl rounded-lg bg-bright-blue text-white whitespace-nowrap flex-shrink-0'>{linkText}</a>}
      </div>

      <div
        aria-hidden={condensed}
        className={`grid transition-[grid-template-rows,visibility] duration-500 ease-in-out ${
          condensed ? 'grid-rows-[0fr] invisible pointer-events-none' : 'grid-rows-[1fr] visible'
        }`}
      >
        <div className='overflow-hidden'>
          <div className='flex flex-col gap-[24px] pt-[12px]'>
            <h4 className='font-serif text-4xl text-deep-blue'>
              {subheading}
              {italicSubheading && (
                <>
                  <br />
                  <span className='font-serif-italic text-[0.833em]'>{italicSubheading}</span>
                </>
              )}
            </h4>
            <ul className='font-sans text-2xl text-deep-blue list-disc list-outside pl-8 space-y-[12px]'>
              {children}
            </ul>
            {media}
            {link && <a href={link} className='sm:hidden px-4 py-2 font-serif text-xl rounded-lg bg-bright-blue text-white self-start'>{linkText}</a>}
          </div>
        </div>
      </div>
    </div>
  );
}
