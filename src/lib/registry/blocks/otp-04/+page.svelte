<script lang="ts">
  import Artwork from './components/artwork.svelte';
  import OTPForm from './components/otp-form.svelte';
</script>

<main class="flex min-h-svh items-center justify-center bg-surface-container p-2 sm:p-6">
  <div class="grid w-full max-w-4xl grid-cols-1 gap-4 rounded-3xl bg-surface p-4 md:grid-cols-2">
    <Artwork class="max-md:h-48" />
    <OTPForm class="p-2 md:p-6" />
  </div>
</main>
