<script setup>
definePageMeta({
  layout: 'auth'
})

import { ref } from "vue";
import { useRouter } from "vue-router";

const router = useRouter();

const roles = [
  "Zila Parishad",
  "Panchayat Samiti",
  "Gram Panchayat",
  "Employee"
];

const roleEmails = {
  "Zila Parishad": "zila@test.com",
  "Panchayat Samiti": "samiti@test.com",
  "Gram Panchayat": "gram@test.com",
  "Employee": "emp@test.com"
};

const selectedRole = ref(null);
const email = ref("");
const step = ref(1);
const error = ref(false);

const otp = ref(["", "", "", "", "", ""]);
const otpError = ref("");

function selectRole(role) {
  selectedRole.value = role;
  email.value = roleEmails[role];
}

function handleLogin() {
  if (!selectedRole.value || email.value !== roleEmails[selectedRole.value]) {
    error.value = true;
    return;
  }

  error.value = false;
  step.value = 2;
}

function handleOtpInput(index, event) {
  const value = event.target.value;

  if (!/^\d?$/.test(value)) return;

  otp.value[index] = value;

  if (value && index < 5) {
    event.target.nextElementSibling.focus();
  }
}

function handleBackspace(index, event) {
  if (!otp.value[index] && index > 0) {
    event.target.previousElementSibling.focus();
  }
}

function handleOTP() {
  const enteredOtp = otp.value.join("");

  if (enteredOtp.length !== 6) {
    otpError.value = "Enter complete OTP";
    return;
  }

  if (enteredOtp === "123456") {
    otpError.value = "";
    localStorage.setItem('loggedUser', JSON.stringify({
      role: selectedRole.value,
      email: email.value,
      authenticated: true
    }))
    router.push("/dashboard");
  } else {
    resetOTP()
    otpError.value = "Invalid OTP";
  }
}

function resendOTP() {
  resetOTP()
}

function goBack() {
  step.value = 1;
  resetOTP()
}

function resetOTP() {
  otp.value = ["", "", "", "", "", ""];
  otpError.value = "";
}
</script>
<template>
  <div class="flex items-center justify-center">
    <div
      class="relative overflow-hidden bg-gradient-to-br from-black via-gray-950 to-purple-950 rounded-xl w-full max-w-md border border-gray-800 transition-all duration-300 hover:shadow-[0_0_25px_rgba(168,85,247,0.6)] hover:border-purple-500">
      <div class="flex w-[200%] transition-transform duration-500"
        :style="{ transform: step === 2 ? 'translateX(-50%)' : 'translateX(0%)' }">
        <div class="w-full pr-4 m-8">
          <h2 class="text-2xl font-bold mb-4 text-center">
            HRMS Portal – Panchayati Raj
          </h2>

          <p class="text-gray-400 text-sm text-center mb-6">
            Select a role and access your account via email login
          </p>
          <div class="grid grid-cols-2 gap-3 mb-6">
            <div v-for="role in roles" :key="role" @click="selectRole(role)" :class="[
              'cursor-pointer p-3 text-center rounded border transition',
              selectedRole === role
                ? 'bg-purple-600 border-purple-500'
                : 'bg-gray-800 border-gray-700 hover:border-purple-500 hover:bg-gray-700'
            ]">
              {{ role }}
            </div>
          </div>
          <input v-model="email" type="email" placeholder="Enter your email"
            class="w-full mb-4 bg-gray-800 border border-gray-700 p-2 rounded focus:ring-2 focus:ring-purple-500 outline-none" />

          <button @click="handleLogin" class="w-full bg-purple-600 hover:bg-purple-700 py-2 rounded transition">
            Login
          </button>

          <p v-if="error" class="text-red-400 text-sm mt-3 text-center">
            Invalid credentials for selected role
          </p>
          <p v-else class="mt-8">
          </p>
        </div>
        <div class="w-full pl-4 m-8 flex flex-col justify-center">
          <h2 class="text-xl font-semibold mb-4 text-center">Enter OTP</h2>
          <p v-if="otpError" class="text-red-400 text-sm text-center mb-2">
            {{ otpError }}
          </p>
          <p v-else class="mb-7"></p>
          <div class="flex justify-between mb-4">
            <input v-for="(digit, index) in otp" :key="index" type="password" maxlength="1"
              class="w-12 h-12 text-center bg-gray-800 border border-gray-700 rounded focus:ring-2 focus:ring-purple-500 outline-none"
              v-model="otp[index]" @input="handleOtpInput(index, $event)"
              @keydown.backspace="handleBackspace(index, $event)" />
          </div>
          <button @click="handleOTP" class="w-full bg-purple-600 hover:bg-purple-700 py-2 rounded transition">
            Proceed
          </button>
          <div class="flex justify-between mt-3 text-sm text-gray-400">
            <button @click="resendOTP" class="hover:text-purple-400">
              Resend OTP
            </button>

            <button @click="goBack" class="hover:text-purple-400">
              Go Back
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>