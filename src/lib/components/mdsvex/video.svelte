<script lang="ts">
  let {
    src,
    loop = true,
    autoplay = true,
    muted = true,
  }: { src: string; loop?: boolean; autoplay?: boolean; muted?: boolean } = $props();
</script>

<video {src} {loop} {autoplay} {muted} playsinline></video>
