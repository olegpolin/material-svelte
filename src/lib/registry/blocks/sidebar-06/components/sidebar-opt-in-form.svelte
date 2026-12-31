<script lang="ts">
  import { Button } from '#lib/components/ui/button/index.js';
  import * as Card from '#lib/components/ui/card/index.js';
  import * as Sidebar from '#lib/components/ui/sidebar/index.js';
</script>

<Card.Root class="rounded-2xl bg-tertiary-container text-on-tertiary-container">
  <Card.Header>
    <Card.Title>Stay in the loop</Card.Title>
    <Card.Description class="text-inherit">
      One email a month, only the good parts.
    </Card.Description>
  </Card.Header>
  <Card.Content>
    <form class="flex flex-col gap-3">
      <Sidebar.Input type="email" placeholder="Email" aria-label="Email" required />
      <Button type="submit">Subscribe</Button>
    </form>
  </Card.Content>
</Card.Root>
