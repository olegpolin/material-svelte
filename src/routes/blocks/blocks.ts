export const categories = ['Featured', 'Sidebar', 'Login', 'Signup', 'OTP'] as const;

export type BlockCategory = (typeof categories)[number];

export type Block = {
  name: string;
  title: string;
  description: string;
  category: BlockCategory;
};

export const blocks: Block[] = [
  {
    name: 'dashboard-01',
    title: 'Dashboard',
    description: 'Key numbers, a chart and a data table beside a sidebar.',
    category: 'Featured',
  },
  {
    name: 'mail-01',
    title: 'Mail',
    description: 'A list and a detail pane that become one pane on phones.',
    category: 'Featured',
  },
  {
    name: 'music-01',
    title: 'Music player',
    description: 'A player with morphing controls, wavy progress and a carousel.',
    category: 'Featured',
  },
  {
    name: 'settings-01',
    title: 'Settings',
    description: 'Segmented lists with switches, sliders and chips.',
    category: 'Featured',
  },
  {
    name: 'sidebar-01',
    title: 'Sections',
    description: 'A sidebar with its navigation grouped by section.',
    category: 'Sidebar',
  },
  {
    name: 'sidebar-02',
    title: 'Collapsible sections',
    description: 'A sidebar with sections that open and close.',
    category: 'Sidebar',
  },
  {
    name: 'sidebar-04',
    title: 'Floating',
    description: 'A floating sidebar with submenus.',
    category: 'Sidebar',
  },
  {
    name: 'sidebar-05',
    title: 'Collapsible submenus',
    description: 'A sidebar with submenus that open and close.',
    category: 'Sidebar',
  },
  {
    name: 'sidebar-06',
    title: 'Submenus as menus',
    description: 'A sidebar with submenus in dropdown menus.',
    category: 'Sidebar',
  },
  {
    name: 'sidebar-07',
    title: 'Collapses to icons',
    description: 'A sidebar that becomes a narrow column of icons.',
    category: 'Sidebar',
  },
  {
    name: 'sidebar-08',
    title: 'Inset',
    description: 'An inset sidebar with secondary navigation.',
    category: 'Sidebar',
  },
  {
    name: 'sidebar-09',
    title: 'Nested',
    description: 'Two sidebars side by side, one with icons and one with a list.',
    category: 'Sidebar',
  },
  {
    name: 'sidebar-10',
    title: 'In a popover',
    description: 'A sidebar in a popover, beside a sidebar with favorites and workspaces.',
    category: 'Sidebar',
  },
  {
    name: 'sidebar-11',
    title: 'File tree',
    description: 'A sidebar with changed files and a collapsible file tree.',
    category: 'Sidebar',
  },
  {
    name: 'sidebar-12',
    title: 'Calendar',
    description: 'A sidebar with a calendar and a list of calendars.',
    category: 'Sidebar',
  },
  {
    name: 'sidebar-13',
    title: 'In a dialog',
    description: 'A sidebar in a settings dialog.',
    category: 'Sidebar',
  },
  {
    name: 'sidebar-15',
    title: 'Left and right',
    description: 'A sidebar on each side of the page.',
    category: 'Sidebar',
  },
  {
    name: 'sidebar-16',
    title: 'Below a header',
    description: 'A sidebar below a search app bar that spans the page.',
    category: 'Sidebar',
  },
  {
    name: 'login-01',
    title: 'Login',
    description: 'A simple login form.',
    category: 'Login',
  },
  {
    name: 'login-02',
    title: 'Login beside a cover',
    description: 'A login form beside a cover with morphing shapes.',
    category: 'Login',
  },
  {
    name: 'login-03',
    title: 'Wide login',
    description: 'A login form with its title on one side and its fields on the other.',
    category: 'Login',
  },
  {
    name: 'login-04',
    title: 'Login with artwork',
    description: 'A login form and artwork in one pane.',
    category: 'Login',
  },
  {
    name: 'login-05',
    title: 'Email login',
    description: 'A login form that only asks for an email address.',
    category: 'Login',
  },
  {
    name: 'signup-01',
    title: 'Signup',
    description: 'A simple signup form.',
    category: 'Signup',
  },
  {
    name: 'signup-02',
    title: 'Signup beside a cover',
    description: 'A signup form beside a cover with morphing shapes.',
    category: 'Signup',
  },
  {
    name: 'signup-03',
    title: 'Wide signup',
    description: 'A signup form with its title on one side and its fields on the other.',
    category: 'Signup',
  },
  {
    name: 'signup-04',
    title: 'Signup with artwork',
    description: 'A signup form and artwork in one pane.',
    category: 'Signup',
  },
  {
    name: 'signup-05',
    title: 'Email signup',
    description: 'A signup form that only asks for an email address.',
    category: 'Signup',
  },
  {
    name: 'otp-01',
    title: 'OTP',
    description: 'A simple form for a one-time password.',
    category: 'OTP',
  },
  {
    name: 'otp-02',
    title: 'OTP beside a cover',
    description: 'A one-time password form beside a cover with morphing shapes.',
    category: 'OTP',
  },
  {
    name: 'otp-03',
    title: 'Wide OTP',
    description: 'A one-time password form with its title on one side and the code on the other.',
    category: 'OTP',
  },
  {
    name: 'otp-04',
    title: 'OTP with artwork',
    description: 'A one-time password form and artwork in one pane.',
    category: 'OTP',
  },
  {
    name: 'otp-05',
    title: 'Centered OTP',
    description: 'A one-time password form without a pane.',
    category: 'OTP',
  },
];
