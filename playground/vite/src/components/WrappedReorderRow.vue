<script setup lang="ts">
import { Reorder } from 'motion-v'

// Deliberately does nothing but wrap Reorder.Item, so the only difference from the
// other list is that the item is a component's root rather than written in the v-for.
defineProps<{ value: number }>()
</script>

<template>
  <Reorder.Item
    :value="value"
    :data-testid="`wrapped-item-${value}`"
    class="bg-white p-4 rounded shadow-sm border cursor-grab active:cursor-grabbing"
    style="list-style: none;"
  >
    Item {{ value }}
  </Reorder.Item>
</template>
