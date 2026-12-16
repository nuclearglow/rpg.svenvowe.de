<script lang="ts">
  import { page } from '$app/state';
  import { transitionDelay, transitionDuration } from '$lib/config';
  import type { Snippet } from 'svelte';
  import { fade } from 'svelte/transition';

  let { children }: { children: Snippet } = $props();
</script>

{#key page.url.pathname}
  <div class="transition" in:fade={{ delay: transitionDelay, duration: transitionDuration }}>
    {@render children()}
  </div>
{/key}

<style>
  .transition {
    height: 100%;
  }
</style>
