<script setup>
function beforeEnter(element) {
  element.style.height = '0'
  element.style.opacity = '0'
  element.style.overflow = 'hidden'
}

function enter(element) {
  const height = element.scrollHeight
  element.style.height = `${height}px`
  element.style.opacity = '1'
}

function afterEnter(element) {
  element.style.height = 'auto'
  element.style.overflow = ''
}

function beforeLeave(element) {
  element.style.height = `${element.scrollHeight}px`
  element.style.opacity = '1'
  element.style.overflow = 'hidden'
}

function leave(element) {
  element.style.height = '0'
  element.style.opacity = '0'
}
</script>

<template>
  <Transition
    name="accordion"
    @before-enter="beforeEnter"
    @enter="enter"
    @after-enter="afterEnter"
    @before-leave="beforeLeave"
    @leave="leave"
  >
    <slot />
  </Transition>
</template>
