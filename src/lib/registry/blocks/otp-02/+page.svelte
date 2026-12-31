<script lang="ts">
  import Cover from './components/cover.svelte';
  import OTPForm from './components/otp-form.svelte';
</script>

<main class="grid min-h-svh grid-cols-1 gap-4 p-4 lg:grid-cols-2">
  <div class="flex items-center justify-center px-2 py-8">
    <OTPForm />
  </div>
  <Cover class="hidden lg:block" />
</main>
