<template>
  <div class="flex h-screen bg-gray-950 text-gray-100">
    <aside class="w-64 bg-gray-900 border-r border-gray-800 hidden md:flex flex-col">
      <Sidebar />
    </aside>
    <div class="flex-1 flex flex-col">
      <header class="bg-gray-900 border-b border-gray-800 px-6 py-4 flex justify-between items-center">
        <h1 class="font-semibold text-lg">Dashboard</h1>

        <div class="flex items-center gap-4">
          <span class="text-sm text-gray-400">Welcome, Admin</span>
          <div class="w-8 h-8 rounded-full bg-purple-600 flex items-center justify-center text-sm font-bold">
            A
          </div>
        </div>
      </header>
      <main class="p-6 overflow-y-auto">
        <slot />
      </main>
    </div>
  </div>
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