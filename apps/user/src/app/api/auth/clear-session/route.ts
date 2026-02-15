import { PreservedKeys } from "@workspace/constants";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";

/**
 * Route Handler that clears auth cookies and redirects to login.
 * Used when session expires or user logs out - cookie modification
 * must happen in a Route Handler (or Server Action), not in nested
 * async contexts that lose the request context.
 */
export async function GET() {
  console.log("CLEARING SESSION ...");

  const cookieStore = await cookies();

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

  return NextResponse.json({ message: "Session cleared" });
}
