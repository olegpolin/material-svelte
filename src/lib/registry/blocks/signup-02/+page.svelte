<script lang="ts">
  import Cover from './components/cover.svelte';
  import SignupForm from './components/signup-form.svelte';
</script>

<main class="grid min-h-svh gap-4 p-4 lg:grid-cols-2">
  <div class="flex items-center justify-center px-2 py-8">
    <SignupForm />
  </div>
  <Cover class="hidden lg:block" />
</main>
