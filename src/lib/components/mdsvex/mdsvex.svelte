<script lang="ts" module>
  import h2 from '$lib/components/mdsvex/h2.svelte';
  import img from '$lib/components/mdsvex/img.svelte';
  import li from '$lib/components/mdsvex/li.svelte';
  import p from '$lib/components/mdsvex/p.svelte';

  /** Replaces the Markdown components with our own custom components */
  export { h2, img, li, p };
</script>

<script lang="ts">
  import type { Snippet } from 'svelte';

  let { children }: { children?: Snippet } = $props();
</script>

{@render children?.()}
