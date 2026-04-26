<script setup>
import { computed } from "vue";

// SSR safe user fetch
const user = process.client
  ? JSON.parse(localStorage.getItem("loggedUser"))
  : null;

const role = user?.role || "Employee";

/* ---------------- DATA ---------------- */

const stats = computed(() => {
  if (role === "Zila Parishad") {
    return [
      { label: "Total Employees", value: 1240, color: "text-purple-400" },
      { label: "Present Today", value: 1102, color: "text-green-400" },
      { label: "Absent Today", value: 138, color: "text-red-400" },
      { label: "Pending Approvals", value: 42, color: "text-yellow-400" },
      { label: "Pension Cases", value: 18, color: "text-blue-400" }
    ];
  }

  return [];
});

const actions = computed(() => {
  if (role === "Zila Parishad") {
    return [
      { label: "Leave Requests Pending", count: 25 },
      { label: "Loan Applications Pending", count: 10 },
      { label: "Pension Approvals Pending", count: 6 }
    ];
  }
  return [];
});

const blocks = computed(() => {
  if (role === "Zila Parishad") {
    return [
      { name: "Block A", pending: 12 },
      { name: "Block B", pending: 9 },
      { name: "Block C", pending: 7 }
    ];
  }
  return [];
});

const notifications = [
  "New HR policy released",
  "5 leaves approved today",
  "System maintenance scheduled"
];
</script>

<template>
  <div class="space-y-6">

    <!-- 🔷 TOP CARDS -->
    <div class="grid grid-cols-1 md:grid-cols-5 gap-4">
      <div
        v-for="card in stats"
        :key="card.label"
        class="bg-gray-900 border border-gray-800 p-4 rounded-lg hover:border-purple-500 transition"
      >
        <div class="text-sm text-gray-400">{{ card.label }}</div>
        <div class="text-2xl font-bold mt-1" :class="card.color">
          {{ card.value }}
        </div>
      </div>
    </div>

    <!-- 🔷 ACTION REQUIRED -->
    <div class="bg-gray-900 border border-gray-800 rounded-lg p-4">
      <h2 class="text-lg font-semibold mb-3">🚨 Action Required</h2>

      <div class="space-y-2">
        <div
          v-for="item in actions"
          :key="item.label"
          class="flex justify-between p-2 bg-gray-800 rounded hover:bg-gray-700"
        >
          <span>{{ item.label }}</span>
          <span class="text-red-400 font-bold">{{ item.count }}</span>
        </div>
      </div>
    </div>

    <!-- 🔷 MIDDLE GRID -->
    <div class="grid md:grid-cols-2 gap-6">

      <!-- Attendance -->
      <div class="bg-gray-900 border border-gray-800 rounded-lg p-4">
        <h2 class="text-lg font-semibold mb-3">📍 Attendance Overview</h2>

        <div class="grid grid-cols-2 gap-4 text-sm">
          <div>✔ Present: <span class="text-green-400">1102</span></div>
          <div>❌ Absent: <span class="text-red-400">138</span></div>
          <div>⏰ Late: <span class="text-yellow-400">45</span></div>
          <div>📍 Geo Compliance: <span class="text-purple-400">92%</span></div>
        </div>
      </div>

      <!-- MIS -->
      <div class="bg-gray-900 border border-gray-800 rounded-lg p-4">
        <h2 class="text-lg font-semibold mb-3">📊 Block-wise Pending</h2>

        <div class="space-y-2">
          <div
            v-for="b in blocks"
            :key="b.name"
            class="flex justify-between bg-gray-800 p-2 rounded"
          >
            <span>{{ b.name }}</span>
            <span class="text-purple-400">{{ b.pending }}</span>
          </div>
        </div>
      </div>

    </div>

    <!-- 🔷 NOTIFICATIONS -->
    <div class="bg-gray-900 border border-gray-800 rounded-lg p-4">
      <h2 class="text-lg font-semibold mb-3">📢 Notifications</h2>

      <ul class="space-y-2 text-sm text-gray-300">
        <li v-for="note in notifications" :key="note">
          • {{ note }}
        </li>
      </ul>
    </div>

  </div>
</template>