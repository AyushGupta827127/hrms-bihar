<script setup>
import { computed } from "vue";
import { menu } from "./menuConfig";

const user = process.client
  ? JSON.parse(localStorage.getItem("loggedUser"))
  : null;

const role = user?.role || "Employee";

const filteredMenu = computed(() =>
  menu.filter(item =>
    item.roles.includes("all") || item.roles.includes(role)
  )
);

const groupedMenu = computed(() => {
  const groups = {};

  filteredMenu.value.forEach(item => {
    if (!groups[item.group]) {
      groups[item.group] = [];
    }
    groups[item.group].push(item);
  });

  return groups;
});
</script>

<template>
  <aside class="w-64 h-screen bg-gray-900 border-r border-gray-800 hidden md:flex flex-col">
    <div class="p-6 text-xl font-bold text-purple-400">
      HRMS
    </div>
    <nav class="px-4 h-[calc(100vh-76px)] overflow-y-auto">
      <template v-for="(items, group, index) in groupedMenu" :key="group">
        <p class="text-xs text-gray-500 uppercase mt-4 mb-2 px-2">
          {{ group }}
        </p>
        <div class="space-y-1">
          <NuxtLink
            v-for="item in items"
            :key="item.to"
            :to="item.to"
            class="nav-link"
            active-class="nav-active"
          >
            {{ item.icon }} {{ item.label }}
          </NuxtLink>
        </div>
        <hr
          v-if="index !== Object.keys(groupedMenu).length - 1"
          class="border-gray-800 my-3"
        />
      </template>
    </nav>
  </aside>
</template>

<style scoped>
.nav-link {
  @apply block p-2 rounded border border-transparent text-gray-300 transition;
}

.nav-link:hover {
  @apply bg-gray-800 border-purple-500 text-white shadow-[0_0_10px_rgba(168,85,247,0.5)];
}

.nav-active {
  @apply bg-purple-600 text-white border-purple-500;
}
</style>