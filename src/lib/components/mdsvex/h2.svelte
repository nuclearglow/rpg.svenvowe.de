<script lang="ts">
  import { getHash, isHighlightedBySearchTerm, normalizeText } from '$lib/utils';
  import { onMount, type Snippet } from 'svelte';

  let { children }: { children?: Snippet } = $props();

  let data: HTMLHeadingElement;
  let id: string | undefined = $state();
  let isHighlighted = $state(false);

  onMount(async () => {
    const text = normalizeText(data.innerText);

    id = await getHash(text);
    isHighlighted = isHighlightedBySearchTerm(id, text);
  });
</script>

<h2 bind:this={data} {id} class:highlight={isHighlighted}>{@render children?.()}</h2>
