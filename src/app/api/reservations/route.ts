import { NextResponse } from "next/server";

interface ReservationPayload {
  guests?: number;
  day?: string;
  time?: string;
  name?: string;
  phone?: string;
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as ReservationPayload;

    const guests = Number(body.guests);
    const day = typeof body.day === "string" ? body.day.trim() : "";
    const time = typeof body.time === "string" ? body.time.trim() : "";
    const name = typeof body.name === "string" ? body.name.trim() : "";
    const phone = typeof body.phone === "string" ? body.phone.trim() : "";

    if (!Number.isInteger(guests) || guests < 1 || guests > 8) {
      return NextResponse.json(
        { error: { code: "INVALID_GUESTS", message: "Choose between 1 and 8 guests." } },
        { status: 400 }
      );
    }

    if (!day || !time || name.length < 2 || phone.replace(/\D/g, "").length < 7) {
      return NextResponse.json(
        {
          error: {
            code: "INVALID_FIELDS",
            message: "Please fill in day, time, name, and a valid phone number.",
          },
        },
        { status: 400 }
      );
    }

    // Generate short human-friendly booking reference
    const code = Math.random().toString(36).slice(2, 6).toUpperCase();
    const reference = `ZIP-${code}`;

    return NextResponse.json(
      {
        status: "received",
        reference,
        reservation: { guests, day, time, name, phone },
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: { code: "BAD_REQUEST", message: "Invalid JSON payload." } },
      { status: 400 }
    );
  }
}
