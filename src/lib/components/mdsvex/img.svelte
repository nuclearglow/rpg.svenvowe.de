<script lang="ts">
  let { src, alt }: { src: string; alt: string } = $props();
</script>

<!-- lazy loading images in the blog posts -->
<a href={src}>
  <img loading="lazy" {src} {alt} />
</a>
