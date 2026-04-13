"use client";

import {
  FollowComponent,
  KpisCarousel,
  Overview,
  SectionsSlider,
  TopicHero,
} from "@/components";
import { WebRoutes } from "@workspace/constants";
import { Lang, getLocales, localize, useI18n } from "@workspace/i18n";
import { Topic } from "@workspace/types";
import { Breadcrumb, BreadcrumbsComponent } from "@workspace/ui";
import { Bookmark, BookmarkCheck } from "lucide-react";
import React, { useMemo, useState } from "react";

export function TopicPage({ topic }: { topic?: Topic | null }) {
  const { lang } = useI18n();
  const locale = getLocales(lang as Lang);
  const { home } = locale.common.global.breadcrumbs;
  const { follow, unfollow } = locale.common.global.follows;

  const [isFollowing, setIsFollowing] = useState<boolean | undefined>(
    topic?.is_following,
  );
  const { bannerTitle, bannerDescription } = useMemo(() => {
    return {
      bannerTitle:
        localize({
          lang: lang as Lang,
          object: topic,
          key: "name",
        }) ?? "",
      bannerDescription: topic?.children_hierarchy
        ?.map((child) =>
          localize({
            lang: lang as Lang,
            object: child,
            key: "name",
          }),
        )
        .join(", "),
    };
  }, [topic, lang]);

  const crumbs: Breadcrumb[] = [
    {
      title: home,
      route: WebRoutes.HOME_PAGE,
    },
    {
      title: bannerTitle,
      route: WebRoutes.TOPIC_PAGE?.replace("TOPIC_ID", topic?.id || ""),
    },
  ];

  return (
    <div className="w-full">
      <TopicHero
        icon={topic?.topic_metadata?.icon}
        title={bannerTitle}
        description={bannerDescription}
      />

      <section className="lg:w-[83vw] w-full max-w-7xl  container mx-auto gap-2 justify-between h-full flex flex-col px-13 lg:px-0">
        <div className="my-6 flex  items-center justify-between gap-3">
          <BreadcrumbsComponent crumbs={crumbs} />
          {topic?.id && (
            <FollowComponent
              topicId={topic.id}
              isFollowing={isFollowing}
              onFollowingChange={setIsFollowing}
              variant="flat"
              size="md"
              startContent={
                isFollowing ? (
                  <BookmarkCheck size={50} />
                ) : (
                  <Bookmark size={50} />
                )
              }
              className={`${isFollowing ? "border border-danger text-danger" : "border border-green-2 text-green-2"}  rounded-lg`}
            >
              {isFollowing ? unfollow : follow}
            </FollowComponent>
          )}
        </div>

        <Overview
          description={
            localize({
              lang: lang as Lang,
              object: topic,
              key: "description",
            }) ?? undefined
          }
        />

        <KpisCarousel place="topic" />

        <SectionsSlider
          topicId={topic?.id || ""}
          sections={topic?.sections || topic?.children_hierarchy || []}
        />
      </section>
    </div>
  );
}
