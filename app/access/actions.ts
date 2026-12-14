"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import {
  ACCESS_COOKIE,
  ACCESS_COOKIE_MAX_AGE_SECONDS,
  accessToken,
  readAccessCode,
  timingSafeEqual,
} from "@/lib/access";

export interface AccessState {
  error: string | null;
}

export async function verifyAccessCode(_previous: AccessState, formData: FormData): Promise<AccessState> {
  const expectedCode = readAccessCode();
  if (!expectedCode) {
    redirect("/");
  }

  const submitted = String(formData.get("code") ?? "").trim().slice(0, 128);
  const [submittedToken, expectedToken] = await Promise.all([
    accessToken(submitted),
    accessToken(expectedCode),
  ]);

  if (!timingSafeEqual(submittedToken, expectedToken)) {
    return { error: "Código de acceso inválido." };
  }

  const cookieStore = await cookies();
  cookieStore.set(ACCESS_COOKIE, expectedToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: ACCESS_COOKIE_MAX_AGE_SECONDS,
  });
  redirect("/");
}
