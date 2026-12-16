<script>
  // inspired by https://codepen.io/mikegolus/pen/Jegvym
  const quantity = 50;
</script>

{#each Array(quantity) as _, index (index)}
  <div class="firefly"></div>
{/each}

<style lang="sass">
@use 'sass:math'

$quantity: 50

.firefly
  position: fixed
  left: 50%
  top: 50%
  width: 0.4vw
  height: 0.4vw
  margin: -0.2vw 0 0 9.8vw
  // Longhands: the CSS minifier turns a shorthand without a name into "none".
  animation-duration: 200s
  animation-timing-function: ease
  animation-direction: alternate
  animation-iteration-count: infinite
  pointer-events: none

  &::before,
  &::after
    content: ''
    position: absolute
    width: 100%
    height: 100%
    border-radius: 50%
    transform-origin: -10vw

  &::before
    background: black
    opacity: 0.4
    animation: drift ease alternate infinite

  &::after
    background: white
    opacity: 0
    box-shadow: 0 0 0vw 0vw var(--color-firefly)
    animation: drift ease alternate infinite, flash ease infinite


// Randomize Fireflies Motion
@for $i from 1 through $quantity

  $steps: math.random(12) + 16
  $rotationSpeed: math.random(10) + 8s

  .firefly:nth-child(#{$i})
    animation-name: move#{$i}

    &::before
      animation-duration: #{$rotationSpeed}

    &::after
      animation-duration: #{$rotationSpeed}, math.random(6000) + 5000ms
      animation-delay: 0ms, math.random(8000) + 500ms

  @keyframes move#{$i}
    @for $step from 0 through $steps
      #{$step * calc(100 / $steps)}%
        transform: translateX(math.random(100) - 50vw) translateY(math.random(100) - 50vh) scale(calc(math.random(75) / 100) + .25)

@keyframes drift
  0%
    transform: rotate(0deg)
  100%
    transform: rotate(360deg)

@keyframes flash
  0%, 30%, 100%
    opacity: 0
    box-shadow: 0 0 0vw 0vw var(--color-firefly)
  5%
    opacity: 1
    box-shadow: 0 0 2vw 0.4vw var(--color-firefly)

</style>
