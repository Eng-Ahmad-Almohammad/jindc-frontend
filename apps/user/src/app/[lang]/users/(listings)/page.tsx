import { UsersHero, UsersListings } from "@/components";
import React, { Fragment } from "react";

export default function Page() {
  return (
    <Fragment>
      <UsersHero />
      <UsersListings />
    </Fragment>
  );
}
