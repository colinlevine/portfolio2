import type { ReactNode } from 'react';

type CardProps = {
  title: ReactNode;
  subheadings: [ReactNode, ReactNode?];
  link?: string;
  children: ReactNode;
};

// A bordered card for one job or project.
// - subheadings: one or two lines under the title; the second is shown smaller and in italics.
// - link: optional; adds a "Learn More" button (beside the title on desktop, under the bullets on mobile).
// - children: the <li> bullet points.
export default function Card({ title, subheadings: [subheading, italicSubheading], link, children }: CardProps) {
  return (
    <div className='flex flex-col gap-[24px] reveal reveal-left border-2 border-bright-blue rounded-lg p-5'>
      <div className='flex flex-col gap-[12px]'>
        <div className='flex flex-row justify-between items-center sm:gap-4'>
          <h3 className='font-sans text-4xl text-deep-blue font-semibold'>{title}</h3>
          {link && <a href={link} className='hidden sm:block px-4 py-2 font-serif text-xl rounded-lg bg-bright-blue text-white whitespace-nowrap flex-shrink-0'>Learn More</a>}
        </div>
        <h4 className='font-serif text-4xl text-deep-blue'>
          {subheading}
          {italicSubheading && (
            <>
              <br />
              <span className='font-serif-italic text-[0.833em]'>{italicSubheading}</span>
            </>
          )}
        </h4>
      </div>
      <ul className='font-sans text-2xl text-deep-blue list-disc list-outside pl-8 space-y-[12px]'>
        {children}
      </ul>
      {link && <a href={link} className='sm:hidden px-4 py-2 font-serif text-xl rounded-lg bg-bright-blue text-white self-start'>Learn More</a>}
    </div>
  );
}
