import { getUserPermissionsAction } from "@/actions";
import { isAuthorized } from "@/auth";
import { UserDetailsPage } from "@/components";
import { PageCustomProps } from "@workspace/types";
import React from "react";

export default async function Page({
  params,
}: PageCustomProps<{
  userId: string;
}>) {
  const { lang, userId } = await params;

  const { permissionsMatrix } = await getUserPermissionsAction({
    userId,
    lang,
  });

  const canReadUsers = isAuthorized({
    permissions: ["identity.user.read_user"],
    permissionsMatrix,
    operation: "or",
  });

  return <UserDetailsPage canReadUsers={canReadUsers} />;
}
