// Global settings. Everything else reads from HR.config.
window.HR = window.HR || {};
HR.config = {
  USE_MOCK: true,        // set to false when your Flask API is running
  API_URL: "/api",       // base URL of the Flask API
  SHIFT_START: "08:00",
  GRACE_MINUTES: 15
};
