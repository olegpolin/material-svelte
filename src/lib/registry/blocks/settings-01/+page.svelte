<script lang="ts">
  import arrowBackIcon from '@material-symbols/svg-600/rounded/arrow_back.svg?raw';
  import * as AppBar from '#lib/components/ui/app-bar/index.js';
  import * as Avatar from '#lib/components/ui/avatar/index.js';
  import { Button } from '#lib/components/ui/button/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import * as Item from '#lib/components/ui/item/index.js';
  import SettingItem from './components/setting-item.svelte';
  import { categories as data } from './settings.js';

  let categories = $state(data);
  let selected = $state(0);
  /** Phones show either the list or the category. */
  let open = $state(false);

  const category = $derived(categories[selected]);
</script>

<div class="flex h-svh overflow-hidden bg-surface text-on-surface">
  <nav
    aria-label="Settings"
    class={['flex-1 overflow-y-auto md:max-w-2/5 lg:max-w-104', open && 'max-md:hidden']}
  >
    <AppBar.Root size="medium">
      <AppBar.Content><AppBar.Title>Settings</AppBar.Title></AppBar.Content>
    </AppBar.Root>
    <div class="flex flex-col gap-4 p-4 pt-2">
      <Item.Root
        variant="segmented"
        href="##"
        class="rounded-full bg-primary-container text-on-primary-container"
      >
        <Item.Media>
          <Avatar.Root size="lg">
            <Avatar.Fallback class="bg-primary text-on-primary">A</Avatar.Fallback>
          </Avatar.Root>
        </Item.Media>
        <Item.Content>
          <Item.Title class="type-title-md">Ana Costa</Item.Title>
          <Item.Description class="text-inherit">Account and devices</Item.Description>
        </Item.Content>
      </Item.Root>
      <Item.Group>
        {#each categories as { title, description, icon, shape, color }, index (title)}
          <Item.Root
            variant="segmented"
            selected={index === selected}
            onclick={() => {
              selected = index;
              open = true;
            }}
            class="max-md:data-selected:bg-surface-container max-md:data-selected:text-on-surface max-md:data-selected:[--item-corner:initial]"
          >
            <Item.Media
              class={[
                'size-12 md:group-data-selected/item:bg-primary md:group-data-selected/item:text-on-primary',
                color,
              ]}
              style="clip-path: {shape}"
            >
              <Icon {icon} />
            </Item.Media>
            <Item.Content>
              <Item.Title>{title}</Item.Title>
              <Item.Description>{description}</Item.Description>
            </Item.Content>
          </Item.Root>
        {/each}
      </Item.Group>
    </div>
  </nav>

  <main
    class={[
      'min-w-0 flex-1 overflow-y-auto transition-[translate,opacity] spring max-md:starting:translate-x-1/4 max-md:starting:opacity-0',
      !open && 'max-md:hidden',
    ]}
  >
    <div class="mx-auto flex max-w-3xl flex-col gap-4 p-4">
      <header
        class={[
          'relative flex h-60 flex-col justify-end overflow-hidden rounded-4xl p-6 transition-[background-color,color] effects-slow',
          category.color,
        ]}
      >
        <Button
          variant="tonal"
          size="icon-sm"
          aria-label="Back"
          class="absolute start-4 top-4 md:hidden"
          onclick={() => (open = false)}
        >
          <Icon icon={arrowBackIcon} class="rtl:-scale-x-100" />
        </Button>
        <div
          class="absolute end-6 top-6 grid size-28 place-items-center bg-primary text-on-primary transition-[clip-path] spring-slow sm:size-48"
          style:clip-path={category.shape}
        >
          <Icon icon={category.icon} class="size-12 sm:size-20" />
        </div>
        <h1 class="type-display-sm type-emphasized sm:type-display-md sm:type-emphasized">
          {category.title}
        </h1>
        <p class="type-body-lg">{category.description}</p>
      </header>
      {#each category.groups as group, index (category.title + index)}
        <Item.Group>
          {#each group as setting, index (setting.title)}
            <SettingItem bind:setting={group[index]} />
          {/each}
        </Item.Group>
      {/each}
    </div>
  </main>
</div>
