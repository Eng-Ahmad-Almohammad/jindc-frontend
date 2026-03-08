"use client";

import { useGetMyFollows, useUnfollowTopic } from "@/hooks";
import { addToast } from "@heroui/react";
import { useQueryClient } from "@tanstack/react-query";
import { useI18n } from "@workspace/i18n";
import { Bell } from "lucide-react";
import React, { useCallback } from "react";
import { FollowingTable } from "./following-table";

export function FollowingDetails() {
  const { locale } = useI18n();
  const { followings } = locale.web.profile;
  const queryClient = useQueryClient();
  const { data, isLoading } = useGetMyFollows();
  const { mutateAsync: unfollowTopic } = useUnfollowTopic();

  const follows = data?.data ?? [];

  const handleDeleteRequest = useCallback(
    async (topicId: string) => {
      if (!topicId) return;
      const response = await unfollowTopic({ topicId });
      if (response?.success) {
        addToast({ title: followings.unfollowSuccess, color: "success" });
        await queryClient.invalidateQueries({ queryKey: ["GetMyFollows"] });
      } else {
        addToast({
          title: response?.message ?? followings.unfollowError,
          color: "danger",
        });
      }
    },
    [unfollowTopic, queryClient, followings.unfollowSuccess, followings.unfollowError],
  );

  return (
    <div className="flex w-full flex-col gap-6 rounded-large bg-white p-6 shadow-sm">
      <h2 className="flex items-center gap-2 text-lg font-semibold text-foreground">
        <Bell size={20} />
        <span>{followings.title}</span>
      </h2>

      <div className="overflow-x-auto rounded-large border border-default-200">
        <FollowingTable
          follows={follows}
          onDeleteRequest={handleDeleteRequest}
          isLoading={isLoading}
          strings={{
            topicName: followings.topicName,
            actions: followings.actions,
            emptyState: followings.emptyState,
          }}
        />
      </div>
    </div>
  );
}
