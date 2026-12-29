import { type VariantProps, tv } from 'tailwind-variants';

/** Shared by dropdown menu, context menu, menubar and select. */
export const menuVariants = tv({
  base: [
    'z-50 grid max-h-(--bits-floating-available-height) max-w-70 min-w-28 origin-(--bits-floating-transform-origin) gap-1 overflow-x-hidden overflow-y-auto rounded-lg bg-(--menu) p-1 text-(--on-menu) shadow-sm outline-none',
    // The menu becomes less round while the focus is in its submenu.
    'not-focus-within:has-aria-expanded:rounded-sm',
    // Groups that directly follow each other are separated by a gap.
    'has-[>[role=group]+[role=group]]:gap-0.5 has-[>[role=group]+[role=group]]:bg-transparent has-[>[role=group]+[role=group]]:p-0 has-[>[role=group]+[role=group]]:*:rounded-sm has-[>[role=group]+[role=group]]:*:bg-(--menu) has-[>[role=group]+[role=group]]:*:p-1 has-[>[role=group]+[role=group]]:*:shadow-sm',
    'transition-[border-radius] spring-fast motion-reduce:animate-none! data-open:animate-in data-open:fade-in-0 data-open:zoom-in-80 data-closed:animate-out data-closed:effects-fast data-closed:fade-out-0 data-closed:zoom-out-80',
  ],
  variants: {
    variant: {
      standard:
        '[--menu-selected:var(--tertiary-container)] [--menu:var(--surface-container-low)] [--on-menu-selected:var(--on-tertiary-container)] [--on-menu-variant:var(--on-surface-variant)] [--on-menu:var(--on-surface)]',
      vibrant:
        '[--menu-selected:var(--tertiary)] [--menu:var(--tertiary-container)] [--on-menu-selected:var(--on-tertiary)] [--on-menu-variant:var(--on-tertiary-container)] [--on-menu:var(--on-tertiary-container)]',
    },
  },
  defaultVariants: {
    variant: 'standard',
  },
});

export type MenuVariant = VariantProps<typeof menuVariants>['variant'];

export const menuItem = [
  'group/menu-item state-layer touch-target flex min-h-11 cursor-pointer items-center gap-2 rounded-xs px-3 py-2 type-label-lg outline-none select-none first:rounded-t-md last:rounded-b-md',
  'transition-[border-radius,background-color,color] spring-fast',
  'outline-offset-1 outline-secondary focus-visible:not-hover:outline-3 focus-visible:not-hover:outline-solid',
  'data-disabled:pointer-events-none data-disabled:opacity-38 data-inset:ps-10 data-open:[--state-opacity:8%]',
  'data-checked:rounded-md data-checked:bg-(--menu-selected) data-checked:text-(--on-menu-selected) data-checked:[--on-menu-variant:var(--on-menu-selected)]',
  'data-[variant=error]:text-error data-[variant=error]:[--on-menu-variant:var(--error)]',
  "[&_p]:type-body-md [&_p]:text-(--on-menu-variant) [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-5 [&_svg:not([class*='text-'])]:text-(--on-menu-variant)",
];

/** Check icon that pushes the label aside when the item is selected. */
export const menuItemIndicator =
  'flex w-5 overflow-hidden transition-[width,margin,opacity] spring-fast group-aria-[checked=false]/menu-item:-me-2 group-aria-[checked=false]/menu-item:w-0 group-aria-[checked=false]/menu-item:opacity-0';

// Plaintext keeps symbols such as ⌘ before the letter in right-to-left layouts.
export const menuShortcut =
  'ms-auto ps-4 type-label-lg [unicode-bidi:plaintext] text-(--on-menu-variant)';

export const menuLabel =
  '-my-0.5 flex min-h-8 items-center px-3 type-label-lg text-(--on-menu-variant) data-inset:ps-10';

export const menuGroup = 'grid gap-1';

export const menuSeparator = 'mx-2 h-px bg-outline-variant';
