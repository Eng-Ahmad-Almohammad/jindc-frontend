"use client";

import { useGetCurrentCitizenProfile } from "@/hooks";
import { Divider, Skeleton, Tab, Tabs } from "@heroui/react";
import { UserRoutes, WebRoutes } from "@workspace/constants";
import { useCustomRouter, useWindowSize } from "@workspace/hooks";
import { useI18n } from "@workspace/i18n";
import { BreadcrumbsComponent } from "@workspace/ui";
import {
  Bell,
  Bookmark,
  FileText,
  LockIcon,
  Mail,
  TrashIcon,
  UserIcon,
} from "lucide-react";
import { usePathname } from "next/navigation";
import React, { useMemo } from "react";

export function ProfileHero() {
  const { locale } = useI18n();
  const { push } = useCustomRouter();
  const { isSmallDevice } = useWindowSize();
  const pathname = usePathname();

  const {
    personalInfo,
    resetPassword,
    followings,
    reminders,
    myApplications,
    deleteAccount,
    title,
  } = locale.web.profile;
  const { home } = locale.common.global.breadcrumbs;

  const { data: profileResponse, isLoading: isProfileLoading } =
    useGetCurrentCitizenProfile();

  const profile = profileResponse?.data;

  const accountType = useMemo(() => {
    if (profile?.is_researcher === true) {
      return personalInfo.researcher;
    }
    return personalInfo.accountTypeVisitor;
  }, [
    profile?.is_researcher,
    personalInfo.accountTypeVisitor,
    personalInfo.researcher,
  ]);

  const tabs = useMemo(
    () => [
      {
        icon: <UserIcon size={20} />,
        key: WebRoutes.PROFILE_DETAILS_PAGE,
        title: personalInfo.title,
      },
      {
        icon: <LockIcon size={20} />,
        key: WebRoutes.PROFILE_RESET_PASSWORD_PAGE,
        title: resetPassword.title,
        isVisible: true,
      },
      {
        icon: <Bookmark size={20} />,
        key: WebRoutes.PROFILE_FOLLOWINGS_PAGE,
        title: followings.title,
      },
      {
        icon: <Bell size={20} />,
        key: WebRoutes.PROFILE_REMINDERS_PAGE,
        title: reminders.title,
      },
      {
        icon: <FileText size={20} />,
        key: WebRoutes.PROFILE_MY_APPLICATIONS_PAGE,
        title: myApplications.title,
      },
      {
        icon: <TrashIcon size={20} />,
        key: WebRoutes.PROFILE_DELETE_ACCOUNT_PAGE,
        title: deleteAccount.title,
      },
    ],
    [
      personalInfo.title,
      resetPassword.title,
      followings.title,
      reminders.title,
      myApplications.title,
      deleteAccount.title,
    ],
  );

  const crumbs = [
    {
      route: UserRoutes.HOME_PAGE,
      title: home,
    },
    {
      route: WebRoutes.PROFILE_DETAILS_PAGE,
      title: title,
    },
  ];

  const selectedKey = useMemo(() => {
    if (pathname?.includes(WebRoutes.PROFILE_RESET_PASSWORD_PAGE)) {
      return WebRoutes.PROFILE_RESET_PASSWORD_PAGE;
    }
    if (pathname?.includes(WebRoutes.PROFILE_FOLLOWINGS_PAGE)) {
      return WebRoutes.PROFILE_FOLLOWINGS_PAGE;
    }
    if (pathname?.includes(WebRoutes.PROFILE_REMINDERS_PAGE)) {
      return WebRoutes.PROFILE_REMINDERS_PAGE;
    }
    if (pathname?.includes(WebRoutes.PROFILE_MY_APPLICATIONS_PAGE)) {
      return WebRoutes.PROFILE_MY_APPLICATIONS_PAGE;
    }
    if (pathname?.includes(WebRoutes.PROFILE_DELETE_ACCOUNT_PAGE)) {
      return WebRoutes.PROFILE_DELETE_ACCOUNT_PAGE;
    }
    return WebRoutes.PROFILE_DETAILS_PAGE;
  }, [pathname]);

  return (
    <section className="w-full flex flex-col gap-2">
      <BreadcrumbsComponent crumbs={crumbs} />
      <div className="bg-white p-5 rounded-xl">
        <div className="mt-2 flex flex-col gap-1">
          {isProfileLoading ? (
            <>
              <Skeleton className="h-8 w-48 rounded" />
              <div className="flex items-center gap-2">
                <Skeleton className="h-4 w-4 rounded" />
                <Skeleton className="h-4 w-56 rounded" />
                <Skeleton className="h-4 w-6 rounded" />
              </div>
            </>
          ) : (
            <>
              <h1 className="text-2xl font-semibold text-foreground">
                {profile?.full_name}
              </h1>
              <p className="text-small text-default-500 flex items-center gap-2">
                <Mail size={16} />
                {profile?.email}
              </p>
              <span className="text-small text-white px-4 py-1 rounded-full mb-1 bg-green-1-50 w-fit">
                {accountType}
              </span>
            </>
          )}
        </div>

        <Divider />

        <Tabs
          color="primary"
          variant="underlined"
          size="lg"
          className="my-3 border-b-1 border-default-300 w-full"
          isVertical={isSmallDevice}
          selectedKey={selectedKey}
          onSelectionChange={(key) => {
            push({
              href: key as string,
            });
          }}
        >
          {tabs?.map((item) => (
            <Tab
              key={item?.key}
              title={
                <div className="flex items-center gap-2">
                  {item?.icon}
                  {item?.title}
                </div>
              }
              className="font-bold"
            />
          ))}
        </Tabs>
      </div>
    </section>
  );
}
