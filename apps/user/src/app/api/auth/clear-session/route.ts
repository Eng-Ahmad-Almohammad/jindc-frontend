import { PreservedKeys, UserRoutes } from "@workspace/constants";
import { NextResponse } from "next/server";
import { cookies } from "next/headers";

/**
 * Route Handler that clears auth cookies and redirects to login.
 * Used when session expires or user logs out - cookie modification
 * must happen in a Route Handler (or Server Action), not in nested
 * async contexts that lose the request context.
 */
export async function GET(request: Request) {
  const cookieStore = await cookies();

  // Preserve lang for redirect before clearing
  const langCookie = cookieStore.get(PreservedKeys.LANG);
  const lang = langCookie?.value || "ar";

  cookieStore.delete({
    name: PreservedKeys.ACCESS_TOKEN,
    path: "/",
  });
  cookieStore.delete({
    name: PreservedKeys.REFRESH_TOKEN,
    path: "/",
  });
  cookieStore.delete({
    name: PreservedKeys.LANG,
    path: "/",
  });

  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || new URL(request.url).origin;
  return NextResponse.redirect(new URL(`/${lang}${UserRoutes.LOGIN_PAGE}`, baseUrl));
}
