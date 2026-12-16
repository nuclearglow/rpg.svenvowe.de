<script lang="ts">
  import { page } from '$app/state';

  let { icon, url, text, category }: { icon: string; url: string; text: string; category: string } =
    $props();

  let path = $derived(page.url.pathname);
  let active = $derived(path === url || (url === '/' && path.startsWith('/post/')));
</script>

<div class="menu-item category-{category}">
  <img src="/icons/{icon}.png" alt="icon for menu entry {text}" />
  <a class:active href={url}>{text}</a>
</div>

<style lang="scss">
  .menu-item {
    display: flex;
    align-items: center;
    justify-content: flex-start;

    img {
      padding: 0 var(--size-1);
    }

    a {
      color: inherit;
      text-decoration: none;
      font-size: var(--font-size-1);
      transition: color 666ms linear;

      &.active {
        color: gold;
      }
    }

    @media (min-width: 768px) {
      a {
        font-size: var(--font-size-2);
      }
    }

    @media (min-width: 1280px) {
      img {
        width: 32px;
      }
    }
  }
</style>
