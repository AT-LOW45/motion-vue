<script setup lang="ts">
import { ref } from 'vue'
import { Reorder } from 'motion-v'
import WrappedReorderRow from '../../components/WrappedReorderRow.vue'

// Two lists, same data, same drag behaviour. The only difference is whether
// Reorder.Item is written in the v-for or is the root of a child component.
const direct = ref([0, 1, 2, 3, 4, 5])
const wrapped = ref([0, 1, 2, 3, 4, 5])
</script>

<template>
  <div
    class="p-8 flex gap-16"
  >
    <div>
      <h2 class="text-xl font-bold mb-1">
        Reorder.Item in the v-for
      </h2>
      <p
        data-testid="direct-order"
        class="mb-4 font-mono text-sm"
      >
        {{ direct.join(',') }}
      </p>

      <Reorder.Group
        v-model:values="direct"
        class="space-y-2 w-64"
        style="color: black !important;"
      >
        <Reorder.Item
          v-for="item in direct"
          :key="item"
          :value="item"
          :data-testid="`direct-item-${item}`"
          class="bg-white p-4 rounded shadow-sm border cursor-grab active:cursor-grabbing"
          style="list-style: none;"
        >
          Item {{ item }}
        </Reorder.Item>
      </Reorder.Group>
    </div>

    <div>
      <h2 class="text-xl font-bold mb-1">
        Reorder.Item inside a component
      </h2>
      <p
        data-testid="wrapped-order"
        class="mb-4 font-mono text-sm"
      >
        {{ wrapped.join(',') }}
      </p>

      <Reorder.Group
        v-model:values="wrapped"
        class="space-y-2 w-64"
        style="color: black !important;"
      >
        <WrappedReorderRow
          v-for="item in wrapped"
          :key="item"
          :value="item"
        />
      </Reorder.Group>
    </div>
  </div>
</template>
