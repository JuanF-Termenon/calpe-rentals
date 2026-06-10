import { NextResponse } from "next/server";
import { sendWhatsApp } from "@/lib/whatsapp";
import { z } from "zod";

const schema = z.object({
  to: z.string().min(8),
  body: z.string().min(1),
  bookingId: z.string().optional(),
  organizationId: z.string().optional(),
});

export async function POST(request: Request) {
  try {
    const json = await request.json();
    const data = schema.parse(json);

    const result = await sendWhatsApp({
      to: data.to,
      body: data.body,
    });

    if (!result.success) {
      return NextResponse.json({ error: result.error }, { status: 400 });
    }

    return NextResponse.json({
      success: true,
      messageId: result.messageId,
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: error.flatten() }, { status: 400 });
    }
    return NextResponse.json({ error: "Error interno" }, { status: 500 });
  }
}
