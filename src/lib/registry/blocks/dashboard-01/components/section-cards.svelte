<script lang="ts">
  import groupIcon from '@material-symbols/svg-600/rounded/group.svg?raw';
  import paymentsIcon from '@material-symbols/svg-600/rounded/payments.svg?raw';
  import shoppingBagIcon from '@material-symbols/svg-600/rounded/shopping_bag.svg?raw';
  import trendingDownIcon from '@material-symbols/svg-600/rounded/trending_down.svg?raw';
  import trendingUpIcon from '@material-symbols/svg-600/rounded/trending_up.svg?raw';
  import visibilityIcon from '@material-symbols/svg-600/rounded/visibility.svg?raw';
  import { Badge } from '#lib/components/ui/badge/index.js';
  import * as Card from '#lib/components/ui/card/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import { clover4Leaf, cookie9Sided, gem, sunny } from '#lib/registry/lib/shapes.js';

  const cards = [
    {
      title: 'Revenue',
      value: '$12,480',
      change: 12.5,
      icon: paymentsIcon,
      shape: sunny,
      color: 'bg-primary-container text-on-primary-container',
      iconColor: 'bg-primary text-on-primary',
    },
    {
      title: 'New customers',
      value: '1,234',
      change: -4.2,
      icon: groupIcon,
      shape: clover4Leaf,
      color: 'bg-tertiary-container text-on-tertiary-container',
      iconColor: 'bg-tertiary text-on-tertiary',
    },
    {
      title: 'Orders',
      value: '4,567',
      change: 8.1,
      icon: shoppingBagIcon,
      shape: cookie9Sided,
      color: 'bg-secondary-container text-on-secondary-container',
      iconColor: 'bg-secondary text-on-secondary',
    },
    {
      title: 'Visitors',
      value: '45,678',
      change: 4.5,
      icon: visibilityIcon,
      shape: gem,
      color: 'bg-surface-container-highest text-on-surface',
      iconColor: 'bg-inverse-surface text-inverse-on-surface',
    },
  ];
</script>

<div class="grid gap-2 @xs:grid-cols-2 @xl:gap-4 @3xl:grid-cols-4">
  {#each cards as { title, value, change, icon, shape, color, iconColor } (title)}
    <Card.Root class={['justify-between rounded-2xl', color]}>
      <div class="flex items-start justify-between px-(--card-spacing)">
        <div class={['grid size-14 place-items-center', iconColor]} style:clip-path={shape}>
          <Icon {icon} />
        </div>
        <Badge variant="outlined" class="text-inherit inset-ring-current">
          <Icon icon={change > 0 ? trendingUpIcon : trendingDownIcon} data-icon="inline-start" />
          {change > 0 ? '+' : ''}{change}%
        </Badge>
      </div>
      <Card.Content>
        <p class="type-title-md">{title}</p>
        <p class="type-display-sm type-emphasized">{value}</p>
      </Card.Content>
    </Card.Root>
  {/each}
</div>
