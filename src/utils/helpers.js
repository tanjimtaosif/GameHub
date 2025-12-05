import { toast } from "react-toastify";

/** Truncate text with ellipsis for UI previews */
export function truncateText(text = "", maxLength = 120) {
  if (!text) return "";
  return text.length > maxLength ? `${text.slice(0, maxLength)}...` : text;
}

/** Capitalize first letter of a string */
export function capitalize(text = "") {
  if (typeof text !== "string") return "";
  return text.charAt(0).toUpperCase() + text.slice(1);
}

/** Convert numeric/string rating to integer star count */
export function getStars(rating = "0") {
  const r = parseFloat(rating);
  return Number.isNaN(r) ? 0 : Math.round(r);
}

/** Generate a random gradient string */
export function randomGradient() {
  const gradients = [
    ["#8b5cf6", "#22d3ee"],
    ["#22d3ee", "#84cc16"],
    ["#84cc16", "#8b5cf6"],
    ["#f472b6", "#c084fc"],
  ];
  const [a, b] = gradients[Math.floor(Math.random() * gradients.length)];
  return `linear-gradient(135deg, ${a}55, ${b}55)`;
}

/** Safely open external links with a notification */
export function openExternalLink(url) {
  if (!url || typeof url !== "string" || !/^https?:\/\//i.test(url)) {
    toast.error("Invalid or missing URL.");
    return;
  }
  try {
    window.open(url, "_blank", "noopener,noreferrer");
    toast.info("Opening external site...");
  } catch {
    toast.error("Failed to open the link.");
  }
}

/** Convert Firebase/JS errors into clean user-friendly messages */
export function cleanError(error) {
  if (!error) return "Something went wrong.";
  const msg = (error.message || String(error)).toLowerCase();

  if (msg.includes("auth/invalid-credential")) return "Invalid email or password.";
  if (msg.includes("auth/email-already-in-use")) return "Email already in use.";
  if (msg.includes("auth/weak-password")) return "Weak password (min 6 characters).";
  if (msg.includes("auth/user-not-found")) return "User not found.";
  if (msg.includes("auth/wrong-password")) return "Incorrect password.";
  if (msg.includes("auth/network-request-failed")) return "Network error. Check your connection.";

  return msg.replace("firebase:", "").trim();
}

/** Scroll smoothly (or instantly) to top */
export function scrollToTop(smooth = true) {
  if (typeof window !== "undefined") {
    window.scrollTo({ top: 0, behavior: smooth ? "smooth" : "auto" });
  }
}

/** Debounce helper for search/filter inputs */
export function debounce(fn, delay = 400) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
}
