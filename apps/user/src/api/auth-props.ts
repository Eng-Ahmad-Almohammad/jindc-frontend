"use server";

import { clearSession, getCookieAction, onTokensRefreshed } from "@/actions";
import { PreservedKeys } from "@workspace/constants";

export async function getAuthProps() {
  return {
    accessToken:
      (await getCookieAction({ key: PreservedKeys.ACCESS_TOKEN })) || undefined,
    refreshToken:
      (await getCookieAction({ key: PreservedKeys.REFRESH_TOKEN })) ||
      undefined,
    onTokensRefreshed,
    clearSession,
  };
}
