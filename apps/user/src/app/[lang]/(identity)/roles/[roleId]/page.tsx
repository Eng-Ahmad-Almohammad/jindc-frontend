import { getUserPermissionsAction } from "@/actions";
import { isAuthorized } from "@/auth";
import { RoleDetailsPage } from "@/components";
import { PageCustomProps } from "@workspace/types";
import { auth } from "auth";
import React from "react";

export default async function Page({ params }: PageCustomProps) {
  const { lang } = await params;

  const session = await auth();
  const userId = session?.user?.user_id;

  const { permissionsMatrix } = await getUserPermissionsAction({
    userId: (userId as string) || "",
    lang,
  });

  const canReadRoles = isAuthorized({
    permissions: ["identity.role.read_role"],
    permissionsMatrix,
    operation: "or",
  });

  return <RoleDetailsPage canReadRoles={canReadRoles} />;
}
