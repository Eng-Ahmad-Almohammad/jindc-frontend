"use client";

import { useLogout } from "@/hooks/helpers";
import { Button } from "@heroui/react";
import { useWindowSize } from "@workspace/hooks";
import { useI18n } from "@workspace/i18n";
import { LogOutIcon } from "lucide-react";
import { useSession } from "next-auth/react";
import React from "react";

interface LogoutButtonProps {
  onAfterLogout?: () => void;
}

export function LogoutButton({ onAfterLogout }: LogoutButtonProps) {
  const { mutateAsync: logout } = useLogout();
  const { locale } = useI18n();
  const { isSmallDevice } = useWindowSize();
  const { status } = useSession();

  if (status !== "authenticated") return null;

  return (
    <Button
      variant="ghost"
      size="sm"
      color="danger"
      isIconOnly={isSmallDevice}
      onPress={async () => {
        onAfterLogout?.();
        await logout();
      }}
      startContent={<LogOutIcon className="size-4" />}
    >
      {!isSmallDevice && locale.web.header.logout}
    </Button>
  );
}
