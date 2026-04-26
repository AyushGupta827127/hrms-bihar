export const menu = [
  { label: "Dashboard", icon: "📊", to: "/dashboard", roles: ["all"], group: "general" },

  { label: "My Service Book", icon: "📘", to: "#", roles: ["Employee"], group: "core" },
  { label: "Service Book", icon: "📘", to: "#", roles: ["Zila Parishad", "Panchayat Samiti", "Gram Panchayat"], group: "core" },
  { label: "Manage Employees", icon: "👥", to: "#", roles: ["Zila Parishad"], group: "core" },
  { label: "Directory", icon: "📇", to: "#", roles: ["Zila Parishad", "Panchayat Samiti"], group: "core" },

  { label: "Attendance", icon: "🕒", to: "#", roles: ["all"], group: "workforce" },
  { label: "Leave", icon: "📝", to: "#", roles: ["all"], group: "workforce" },

  { label: "Loan", icon: "💰", to: "#", roles: ["all"], group: "finance" },
  { label: "Medical Claims", icon: "🏥", to: "#", roles: ["all"], group: "finance" },

  { label: "Asset Declaration", icon: "📋", to: "#", roles: ["all"], group: "compliance" },

  { label: "Retirement", icon: "🚪", to: "#", roles: ["Zila Parishad", "Panchayat Samiti"], group: "exit" },
  { label: "Pension Sanction", icon: "📄", to: "#", roles: ["Zila Parishad"], group: "exit" },
  { label: "Pension Tracking", icon: "📍", to: "#", roles: ["all"], group: "exit" },

  { label: "MIS Dashboard", icon: "📈", to: "#", roles: ["Zila Parishad", "Panchayat Samiti"], group: "system" }
];