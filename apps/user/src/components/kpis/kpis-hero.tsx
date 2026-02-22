"use client";

import { Button, Input } from "@heroui/react";
import { UserRoutes } from "@workspace/constants";
import { useCustomRouter, useSearchParamsHandler } from "@workspace/hooks";
import { useI18n } from "@workspace/i18n";
import { BreadcrumbsComponent, HeroCard } from "@workspace/ui";
import { Plus, Search } from "lucide-react";
import React, { Fragment, useEffect } from "react";
import { useState } from "react";
import { useDebounce } from "use-debounce";

export function KPIsHero() {
  const { locale } = useI18n();
  const { push } = useCustomRouter();
  const { appendQueryString } = useSearchParamsHandler();
  const [searchValue, setSearchValue] = useState("");
  const [debouncedSearchValue] = useDebounce(searchValue, 700);

  const { hero, addNewKPI } = locale.user.kpis;
  const { search: searchTexts } = locale.common.global;
  const { home } = locale.common.global.breadcrumbs;

  const crumbs = [
    { route: UserRoutes.HOME_PAGE, title: home },
    { route: UserRoutes.TOPICS_PAGE, title: hero?.title },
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
              startContent={<Search className="size-4" />}
              onValueChange={setSearchValue}
              placeholder={searchTexts?.placeholder}
            />

            <Button
              size="sm"
              startContent={<Plus />}
              color="primary"
              onPress={() => push({ href: UserRoutes.KPI_CREATE_PAGE_STEP_1 })}
            >
              <p>{addNewKPI.title}</p>
            </Button>
          </section>
        }
      >
        <h1 className="text-xl font-bold text-brand-steel">{hero?.title}</h1>
      </HeroCard>

      <BreadcrumbsComponent crumbs={crumbs} />
    </Fragment>
  );
}
