'use client';

import {
  Home,
  Code2,
  Mail,
  FileText,
  Link2,
  ExternalLink,
} from 'lucide-react';
import { Dock, DockIcon, DockItem, DockLabel } from '@/components/ui/dock';

const dockItems = [
  {
    title: 'Home',
    icon: Home,
    href: '#top',
  },
  {
    title: 'Works',
    icon: FileText,
    href: '#works',
  },
  {
    title: 'Email',
    icon: Mail,
    href: 'mailto:hello@aaditya.dev',
  },
  {
    title: 'GitHub',
    icon: Code2,
    href: 'https://github.com',
  },
  {
    title: 'LinkedIn',
    icon: Link2,
    href: 'https://linkedin.com',
  },
  {
    title: 'Contact',
    icon: ExternalLink,
    href: '#contact',
  },
];

export function FloatingDock() {
  return (
    <div className='absolute bottom-0 left-1/2 -translate-x-1/2 pb-8'>
      <Dock className='items-end pb-3'>
        {dockItems.map((item, idx) => {
          const Icon = item.icon;
          return (
            <DockItem
              key={idx}
              className='aspect-square rounded-full bg-white dark:bg-neutral-800 border border-gray-200 dark:border-neutral-700 hover:border-gray-300 dark:hover:border-neutral-600 transition-colors'
            >
              <DockLabel>{item.title}</DockLabel>
              <DockIcon>
                <a
                  href={item.href}
                  className='flex items-center justify-center w-full h-full'
                  aria-label={item.title}
                >
                  <Icon className='h-full w-full text-neutral-700 dark:text-neutral-300 p-2' />
                </a>
              </DockIcon>
            </DockItem>
          );
        })}
      </Dock>
    </div>
  );
}
