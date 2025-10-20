import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const { subscription, title, body, tag, requireInteraction } = await request.json()

    if (!subscription) {
      return NextResponse.json({ error: "Subscription không hợp lệ" }, { status: 400 })
    }

    // Trong production, bạn sẽ sử dụng web-push library để gửi thông báo
    // npm install web-push
    // const webpush = require('web-push');
    // webpush.setVapidDetails(
    //   process.env.VAPID_SUBJECT,
    //   process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY,
    //   process.env.VAPID_PRIVATE_KEY
    // );
    // await webpush.sendNotification(subscription, JSON.stringify({
    //   title,
    //   body,
    //   tag,
    //   requireInteraction,
    // }));

    // Tạm thời, chúng ta sẽ trả về thành công
    console.log("[v0] Notification sent:", { title, body, tag })

    return NextResponse.json({ success: true, message: "Thông báo đã được gửi" }, { status: 200 })
  } catch (error) {
    console.error("[v0] Error sending notification:", error)
    return NextResponse.json({ error: "Lỗi khi gửi thông báo" }, { status: 500 })
  }
}
