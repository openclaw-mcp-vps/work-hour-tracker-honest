import { NextResponse } from "next/server";
import { z } from "zod";
import {
  ACCESS_COOKIE_MAX_AGE,
  ACCESS_COOKIE_NAME,
  ACCESS_COOKIE_VALUE
} from "@/lib/access";
import { hasPaidEmail } from "@/lib/db";

const bodySchema = z.object({
  email: z.string().email()
});

export async function POST(request: Request) {
  const body = await request.json();
  const parsed = bodySchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: "Please provide a valid email." }, { status: 400 });
  }

  const paid = await hasPaidEmail(parsed.data.email);
  if (!paid) {
    return NextResponse.json(
      {
        error:
          "No paid subscription found for that email yet. If you just checked out, wait 30 seconds and try again."
      },
      { status: 404 }
    );
  }

  const response = NextResponse.json({ success: true });
  response.cookies.set(ACCESS_COOKIE_NAME, ACCESS_COOKIE_VALUE, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: ACCESS_COOKIE_MAX_AGE
  });

  return response;
}
