import webpush from "web-push"

// Generate VAPID keys
const vapidKeys = webpush.generateVAPIDKeys()

console.log("=== VAPID Keys Generated ===\n")
console.log("NEXT_PUBLIC_VAPID_PUBLIC_KEY:")
console.log(vapidKeys.publicKey)
console.log("\nVAPID_PRIVATE_KEY:")
console.log(vapidKeys.privateKey)
console.log("\nVAPID_SUBJECT:")
console.log("mailto:your-email@example.com")
console.log("\n=== Add these to your environment variables ===")
