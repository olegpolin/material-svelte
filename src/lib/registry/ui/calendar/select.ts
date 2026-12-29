/** Shared by the month and year selects: a menu button with an invisible select on top. */
export const selectButton =
  'state-layer flex h-10 items-center gap-2 rounded-full ps-3 pe-2 type-label-lg outline-offset-2 outline-secondary has-focus-visible:outline-3 has-disabled:text-on-surface/38 has-disabled:[--state-opacity:0%]';

/** Browsers without `base-select` show their own menu instead. */
export const select =
  'absolute inset-0 z-1 cursor-pointer opacity-0 [appearance:base-select] disabled:cursor-default [&::picker(select)]:m-0 [&::picker(select)]:max-h-73 [&::picker(select)]:gap-1 [&::picker(select)]:rounded-lg [&::picker(select)]:border-0 [&::picker(select)]:bg-surface-container-low [&::picker(select)]:p-1 [&::picker(select)]:shadow-sm [&::picker(select)]:[appearance:base-select] [&::picker(select)]:[scrollbar-width:none]';

export const selectOption =
  'flex cursor-pointer items-center bg-surface-container-low text-on-surface outline-none hover:not-checked:bg-on-surface/8 focus-visible:not-checked:bg-on-surface/10';
