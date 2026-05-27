<script lang="ts">
  export let src: string;

  export let loop = true;
  export let autoplay = true;
  export let muted = true;
</script>

<video {src} {loop} {autoplay} {muted} playsinline />
