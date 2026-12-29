<script lang="ts">
  import { page } from '$app/state';
  import CommandMenu from '#lib/components/command-menu.svelte';
  import Logo from '#lib/components/logo.svelte';
  import MobileNav from '#lib/components/mobile-nav.svelte';
  import ModeSwitcher from '#lib/components/mode-switcher.svelte';
  import { siteConfig } from '#lib/config.js';
  import { mainNav } from '#lib/navigation.js';
  import { Button } from '#lib/components/ui/button/index.js';

  // The most specific link that contains the current page.
  const current = $derived(
    mainNav.findLast(({ href }) => `${page.url.pathname}/`.startsWith(`${href}/`)),
  );
</script>

<header class="sticky top-0 z-40 flex h-16 items-center gap-2 bg-surface-container px-2 lg:px-4">
  <MobileNav />
  <a
    href="/"
    class="flex items-center gap-3 rounded-full px-2 type-title-md type-emphasized focus-ring lg:mr-4"
  >
    <Logo />
    <span class="max-[23rem]:sr-only">{siteConfig.name}</span>
  </a>
  <nav aria-label="Main" class="hidden gap-1 lg:flex">
    {#each mainNav as item (item.href)}
      <Button
        variant={item === current ? 'tonal' : 'text'}
        href={item.href}
        aria-current={item === current ? 'page' : undefined}
        class={item === current ? undefined : 'text-on-surface-variant'}
      >
        {item.title}
      </Button>
    {/each}
  </nav>
  <div class="ml-auto flex items-center gap-1">
    <CommandMenu />
    <Button
      variant="text"
      size="icon-sm"
      href={siteConfig.github}
      target="_blank"
      rel="noreferrer"
      aria-label="GitHub repository"
    >
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path
          d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"
        />
      </svg>
    </Button>
    <ModeSwitcher />
  </div>
</header>
