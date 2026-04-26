<script setup>
import { computed } from "vue";

const user = process.client
  ? JSON.parse(localStorage.getItem("loggedUser") || "null")
  : null;

const role = user?.role || "Employee";

const dashboardConfig = {
  "Zila Parishad": {
    stats: [
      { label: "Total Employees", value: 1240, color: "text-purple-400" },
      { label: "Present Today", value: 1102, color: "text-green-400" },
      { label: "Absent Today", value: 138, color: "text-red-400" },
      { label: "Pending Approvals", value: 42, color: "text-yellow-400" },
      { label: "Pension Cases", value: 18, color: "text-blue-400" }
    ],
    actions: [
      { label: "Leave Requests Pending", count: 25 },
      { label: "Loan Applications Pending", count: 10 },
      { label: "Pension Approvals Pending", count: 6 }
    ],
    blocks: [
      { name: "Block A", pending: 12 },
      { name: "Block B", pending: 9 },
      { name: "Block C", pending: 7 }
    ],
    showMIS: true
  },

  "Panchayat Samiti": {
    stats: [
      { label: "Total Employees", value: 420, color: "text-purple-400" },
      { label: "Present Today", value: 380, color: "text-green-400" },
      { label: "Pending Leaves", value: 12, color: "text-yellow-400" },
      { label: "Pending Loans", value: 6, color: "text-blue-400" }
    ],
    actions: [
      { label: "Leave Approvals Pending", count: 12 },
      { label: "Loan Approvals Pending", count: 6 },
      { label: "Attendance Not Marked", count: 9 }
    ],
    blocks: [
      { name: "Panchayat A", pending: 5 },
      { name: "Panchayat B", pending: 3 }
    ],
    showMIS: true
  },

  "Gram Panchayat": {
    stats: [
      { label: "Present Today", value: 38, color: "text-green-400" },
      { label: "Absent Today", value: 7, color: "text-red-400" },
      { label: "Leave Requests", value: 3, color: "text-yellow-400" },
      { label: "Pending Tasks", value: 5, color: "text-purple-400" }
    ],
    actions: [
      { label: "Employees Absent Today", count: 7 },
      { label: "Attendance Not Marked", count: 4 },
      { label: "Pending Declarations", count: 2 }
    ],
    showMIS: false
  },

  "Employee": {
    stats: [
      { label: "Attendance Today", value: "Present", color: "text-green-400" },
      { label: "Leave Balance", value: 12, color: "text-purple-400" },
      { label: "Loan Status", value: "Active", color: "text-blue-400" },
      { label: "Pending Requests", value: 2, color: "text-yellow-400" }
    ],
    actions: [
      { label: "Apply Leave", count: null },
      { label: "Mark Attendance", count: null },
      { label: "Submit Asset Declaration", count: null }
    ],
    showMIS: false
  }
};

const config = computed(() => dashboardConfig[role] || {});

const stats = computed(() => config.value.stats || []);
const actions = computed(() => config.value.actions || []);
const blocks = computed(() => config.value.blocks || []);
const showMIS = computed(() => config.value.showMIS || false);

const notifications = computed(() => {
  return role === "Employee"
    ? [
        "Your leave request is approved",
        "Salary credited",
        "Submit asset declaration"
      ]
    : [
        "New HR policy released",
        "Pending approvals reminder",
        "System maintenance scheduled"
      ];
});
</script>
<template>
  <div class="space-y-6">
    <div class="flex justify-between items-center">
      <h1 class="text-xl font-semibold">
        {{ role }} Dashboard
      </h1>
    </div>
    <div class="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-5 gap-4">
      <div
        v-for="card in stats"
        :key="card.label"
        class="bg-gray-900 border border-gray-800 p-4 rounded-lg hover:border-purple-500 transition cursor-pointer"
      >
        <div class="text-sm text-gray-400">
          {{ card.label }}
        </div>
        <div class="text-2xl font-bold mt-1" :class="card.color">
          {{ card.value }}
        </div>
      </div>
    </div>
    <div class="bg-gray-900 border border-gray-800 rounded-lg p-4">
      <h2 class="text-lg font-semibold mb-3">🚨 Action Required</h2>
      <div class="space-y-2">
        <div
          v-for="item in actions"
          :key="item.label"
          class="flex justify-between items-center p-3 bg-gray-800 rounded hover:bg-gray-700 transition cursor-pointer"
        >
          <span>{{ item.label }}</span>
          <span
            v-if="item.count !== null"
            class="text-red-400 font-bold"
          >
            {{ item.count }}
          </span>

          <span
            v-else
            class="text-purple-400 text-sm"
          >
            Action →
          </span>
        </div>
      </div>
    </div>
    <div class="grid md:grid-cols-2 gap-6">
      <div class="bg-gray-900 border border-gray-800 rounded-lg p-4">
        <h2 class="text-lg font-semibold mb-3">📍 Attendance Overview</h2>
        <div class="grid grid-cols-2 gap-4 text-sm">
          <div>
            ✔ Present:
            <span class="text-green-400">1102</span>
          </div>
          <div>
            ❌ Absent:
            <span class="text-red-400">138</span>
          </div>
          <div>
            ⏰ Late:
            <span class="text-yellow-400">45</span>
          </div>
          <div>
            📍 Geo Compliance:
            <span class="text-purple-400">92%</span>
          </div>
        </div>
      </div>
      <div
        v-if="showMIS"
        class="bg-gray-900 border border-gray-800 rounded-lg p-4"
      >
        <h2 class="text-lg font-semibold mb-3">
          📊 {{ role === 'Zila Parishad' ? 'Block-wise Pending' : 'Panchayat-wise Pending' }}
        </h2>
        <div class="space-y-2">
          <div
            v-for="b in blocks"
            :key="b.name"
            class="flex justify-between bg-gray-800 p-2 rounded"
          >
            <span>{{ b.name }}</span>
            <span class="text-purple-400 font-medium">
              {{ b.pending }}
            </span>
          </div>
        </div>
      </div>
      <div class="bg-gray-900 border border-gray-800 rounded-lg p-4" :class="{ 'md:col-span-2': ['Zila Parishad', 'Panchayat Samiti'].includes(role) }">
        <h2 class="text-lg font-semibold mb-3">📢 Notifications</h2>
        <ul class="space-y-2 text-sm text-gray-300">
          <li
            v-for="note in notifications"
            :key="note"
            class="hover:text-white transition"
          >
            • {{ note }}
          </li>
        </ul>
      </div>
    </div>
  </div>
</template>