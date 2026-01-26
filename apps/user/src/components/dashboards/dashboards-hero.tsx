"use client";

import { Button, Divider, Input, Tab, Tabs } from "@heroui/react";
import { UserRoutes } from "@workspace/constants";
import {
  useCustomRouter,
  useSearchParamsHandler,
  useWindowSize,
} from "@workspace/hooks";
import { useI18n } from "@workspace/i18n";
import { BreadcrumbsComponent, HeroCard } from "@workspace/ui";
import { Plus, Search } from "lucide-react";
import { usePathname } from "next/navigation";
import React, { Fragment, useEffect } from "react";
import { useState } from "react";
import { useDebounce } from "use-debounce";

export function DashboardsHero() {
  const { locale } = useI18n();
  const { addNewDashboard, hero } = locale.user.dashboards;
  const { push } = useCustomRouter();
  const { appendQueryString } = useSearchParamsHandler();
  const [searchValue, setSearchValue] = useState("");
  const [debouncedSearchValue] = useDebounce(searchValue, 700);
  const { isSmallDevice } = useWindowSize();
  const pathname = usePathname();

  const { home } = locale.common.global.breadcrumbs;

  const crumbs = [
    { route: UserRoutes.HOME_PAGE, title: home },
    { route: UserRoutes.DASHBOARDS_UNPUBLISHED_PAGE, title: hero?.dashboards },
  ];

  useEffect(() => {
    appendQueryString({
      searchTerm: debouncedSearchValue,
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedSearchValue]);

  return (
    <Fragment>
      <HeroCard
        endContent={
          <section className="w-full flex items-center gap-2 flex-wrap">
            <Input
              variant="bordered"
              size="sm"
              className="max-w-xs me-auto"
              radius="sm"
              placeholder={hero?.searchNameOrPlace}
              startContent={<Search className="size-4" />}
              onValueChange={setSearchValue}
            />

            <Button
              size="sm"
              startContent={<Plus />}
              color="primary"
              onPress={() =>
                push({ href: UserRoutes.DASHBOARDS_CREATE_PAGE_STEP_1 })
              }
            >
              <p>{addNewDashboard.addNewDashboard}</p>
            </Button>
          </section>
        }
      >
        <h1 className="text-xl font-bold text-brand-steel">{hero?.title}</h1>
        <p className="text-sm text-gray-500">{hero?.searchDescription}</p>
      </HeroCard>

      <BreadcrumbsComponent crumbs={crumbs} />

      <Divider />

      <Tabs
        color="primary"
        variant="underlined"
        className="my-3"
        isVertical={isSmallDevice}
        selectedKey={
          pathname?.includes("published")
            ? UserRoutes.DASHBOARDS_PUBLISHED_PAGE
            : UserRoutes.DASHBOARDS_UNPUBLISHED_PAGE
        }
        onSelectionChange={(key) => {
          push({
            href: key as string,
          });
        }}
      >
        {[
          {
            key: UserRoutes.DASHBOARDS_UNPUBLISHED_PAGE,
            title: hero?.unpublished,
          },
          {
            key: UserRoutes.DASHBOARDS_PUBLISHED_PAGE,
            title: hero?.published,
          },
        ]?.map((item) => (
          <Tab key={item?.key} title={item?.title} className="font-bold" />
        ))}
      </Tabs>
    </Fragment>
  );
}
