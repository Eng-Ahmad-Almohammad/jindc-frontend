"use client";

import { FollowingTableSkeleton } from "@/components";
import {
  Button,
  Table,
  TableBody,
  TableCell,
  TableColumn,
  TableHeader,
  TableRow,
} from "@heroui/react";
import { paginationLimit } from "@workspace/constants";
import { localize, useI18n } from "@workspace/i18n";
import { FollowingTableProps } from "@workspace/types";
import { PaginationComponent } from "@workspace/ui";
import { Trash2 } from "lucide-react";
import React, { useEffect, useMemo, useState } from "react";

export function FollowingTable({
  follows,
  onDeleteRequest,
  strings,
  isLoading = false,
}: FollowingTableProps) {
  const { lang } = useI18n();
  const [page, setPage] = useState(1);
  const pageSize = paginationLimit.followings;

  const paginatedFollows = useMemo(
    () => follows.slice((page - 1) * pageSize, page * pageSize),
    [follows, page, pageSize],
  );

  useEffect(() => {
    if (page > 1 && (page - 1) * pageSize >= follows.length) {
      setPage(1);
    }
  }, [follows.length, page, pageSize]);

  if (isLoading) {
    return <FollowingTableSkeleton />;
  }

  const columns = [
    { key: "topicName", label: strings.topicName },
    { key: "actions", label: strings.actions },
  ];

  return (
    <div className="flex flex-col gap-4 overflow-x-auto rounded-large border border-default-200">
      <Table aria-label="Followed topics" className="min-w-[500px]">
        <TableHeader>
          {columns?.map((col) => (
            <TableColumn key={col.key}>{col.label}</TableColumn>
          ))}
        </TableHeader>
        <TableBody items={paginatedFollows} emptyContent={strings.emptyState}>
          {(follow) => {
            const topicName =
              localize({ lang, object: follow.topic, key: "name" }) ?? "—";
            return (
              <TableRow key={follow.id}>
                <TableCell className="font-medium">{topicName}</TableCell>
                <TableCell>
                  <Button
                    isIconOnly
                    variant="light"
                    color="danger"
                    size="sm"
                    onPress={() => onDeleteRequest(follow.topic?.id ?? "")}
                    aria-label="Unfollow"
                  >
                    <Trash2 size={18} className="text-danger" />
                  </Button>
                </TableCell>
              </TableRow>
            );
          }}
        </TableBody>
      </Table>
      {follows?.length > pageSize && (
        <PaginationComponent
          totalRecords={follows.length}
          page={page}
          pageSize={pageSize}
          setPage={setPage}
        />
      )}
    </div>
  );
}
