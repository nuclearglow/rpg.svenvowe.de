<script lang="ts">
  import PostSubTitle from '$lib/components/PostSubTitle.svelte';
  import { scrollToHash } from '$lib/scroll';
  import { onMount } from 'svelte';

  let { data } = $props();

  let article: HTMLElement;

  onMount(() => scrollToHash(article));
</script>

<svelte:head>
  <title>{data.meta.title}</title>

  <meta property="og:type" content="article" />
  <meta property="og:title" content={data.meta.title} />
</svelte:head>

<article bind:this={article}>
  <!-- Title -->
  <hgroup>
    <h1>{data.meta.title}</h1>
    <div class="subtitle">
      <PostSubTitle date={data.meta.date} hash={data.xpHash} />
    </div>
  </hgroup>

  <!-- Post -->
  <div class="prose">
    <data.content />
  </div>
</article>

<style lang="scss">
  article {
    max-inline-size: var(--size-content-4);
    margin-inline: auto;
    padding-bottom: var(--size-6);
  }

  /* The fixed menu must not cover the target of an anchor link. */
  article :global([id]) {
    scroll-margin-top: calc(var(--menu-height) + var(--size-5));
  }

  h1 {
    font-size: var(--font-size-6);
    max-inline-size: 100%;
  }

  @media only screen and (max-width: 1440px) {
    h1 {
      font-size: var(--font-size-5);
    }
  }
</style>
