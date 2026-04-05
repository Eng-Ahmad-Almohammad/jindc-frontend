"use client";

import { useFollowTopic, useUnfollowTopic } from "@/hooks";
import { Button, ButtonProps, addToast } from "@heroui/react";
import { useQueryClient } from "@tanstack/react-query";
import { WebRoutes } from "@workspace/constants";
import { useCustomRouter } from "@workspace/hooks";
import { useI18n } from "@workspace/i18n";
import { cn } from "@workspace/ui";
import React, { useCallback, useEffect, useState } from "react";

type FollowComponentProps = Omit<ButtonProps, "onPress" | "isLoading"> & {
  topicId: string;
  isFollowing?: boolean;
  /** Button content: label text and/or icon (e.g. children or startContent) */
  children?: React.ReactNode;
  /** Optional callback to notify parent when follow state changes */
  onFollowingChange?: (isFollowing: boolean) => void;
};

export function FollowComponent({
  topicId,
  isFollowing,
  children,
  onFollowingChange,
  ...buttonProps
}: FollowComponentProps) {
  const { locale } = useI18n();
  const { followings } = locale.web.profile;
  const queryClient = useQueryClient();
  const { push } = useCustomRouter();
  const { mutateAsync: followTopic, isPending: isFollowingPending } =
    useFollowTopic();
  const { mutateAsync: unfollowTopic, isPending: isUnfollowingPending } =
    useUnfollowTopic();

  /** Optimistic state so star toggles immediately on success; stays in sync with prop when topicId or isFollowing from server changes. */
  const [optimisticFollowing, setOptimisticFollowing] = useState<
    boolean | null
  >(null);
  const effectiveFollowing = optimisticFollowing ?? isFollowing;

  useEffect(() => {
    setOptimisticFollowing(null);
  }, [topicId, isFollowing]);

  const isPending = isFollowingPending || isUnfollowingPending;

  const handlePress = useCallback(async () => {
    if (!topicId) return;

    if (effectiveFollowing) {
      const response = await unfollowTopic({ topicId });
      if (response?.success) {
        setOptimisticFollowing(false);
        onFollowingChange?.(false);
        addToast({ title: followings.unfollowSuccess, color: "success" });
        await queryClient.invalidateQueries({ queryKey: ["GetMyFollows"] });
      } else {
        push({ href: WebRoutes.LOGIN_PAGE });
      }
    } else {
      const response = await followTopic({ topicId });
      if (response?.success) {
        setOptimisticFollowing(true);
        onFollowingChange?.(true);
        addToast({ title: followings.followSuccess, color: "success" });
        await queryClient.invalidateQueries({ queryKey: ["GetMyFollows"] });
      } else  {
        push({ href: WebRoutes.LOGIN_PAGE });
        addToast({ title:  followings.followError, color: "danger" });
      }
    }
  }, [
    topicId,
    effectiveFollowing,
    followTopic,
    unfollowTopic,
    queryClient,
    followings,
    onFollowingChange,
    push,
  ]);

  return (
    <Button
      onPress={handlePress}
      isLoading={isPending}
      isDisabled={isPending || !topicId}
      aria-label={effectiveFollowing ? "Unfollow" : "Follow"}
      className={cn("hover:bg-transparent", buttonProps.className)}
      {...buttonProps}
    >
      {React.Children.map(children, (child) =>
        React.isValidElement(child) && typeof child.type !== "string"
          ? React.cloneElement(
              child as React.ReactElement<{ className?: string }>,
              {
                className: cn(
                  (child as React.ReactElement<{ className?: string }>).props
                    .className,
                  effectiveFollowing && "fill-current",
                ),
              },
            )
          : child,
      )}
    </Button>
  );
}
