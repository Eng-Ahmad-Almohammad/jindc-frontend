"use client";

import {
  Button,
  Skeleton,
  Table,
  TableBody,
  TableCell,
  TableColumn,
  TableHeader,
  TableRow,
} from "@heroui/react";
import { localize, useI18n } from "@workspace/i18n";
import { FollowingTableProps } from "@workspace/types";
import { PaginationComponent } from "@workspace/ui";
import { Trash2 } from "lucide-react";
import React, { useEffect, useMemo, useState } from "react";

const PAGE_SIZE = 25;


function FollowingTableSkeleton() {
  const columns = 2;
  const skeletonRows = 3;
  return (
    <div className="min-w-[500px] rounded-large">
      <div className="flex gap-4 border-b border-default-200 bg-default-100 p-3">
        {Array.from({ length: columns }).map((_, i) => (
          <Skeleton key={i} className="h-4 flex-1 rounded" />
        ))}
      </div>
      {Array.from({ length: skeletonRows }).map((_, i) => (
        <div
          key={i}
          className="flex gap-4 border-b border-default-100 p-3 last:border-b-0"
        >
          <Skeleton className="h-4 w-32 rounded" />
          <Skeleton className="h-8 w-8 rounded" />
        </div>
      ))}
    </div>
  );
}

export function FollowingTable({
  follows,
  onDeleteRequest,
  strings,
  isLoading = false,
}: FollowingTableProps) {
  const { lang } = useI18n();
  const [page, setPage] = useState(1);

  const paginatedFollows = useMemo(
    () => follows.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE),
    [follows, page],
  );

  useEffect(() => {
    if (page > 1 && (page - 1) * PAGE_SIZE >= follows.length) {
      setPage(1);
    }
  }, [follows.length, page]);

  if (isLoading) {
    return <FollowingTableSkeleton />;
  }

  const columns = [
    { key: "topicName", label: strings.topicName },
    { key: "actions", label: strings.actions },
  ];

  return (
    <div className="flex flex-col gap-4">
      <Table aria-label="Followed topics" className="min-w-[500px]">
        <TableHeader>
          {columns.map((col) => (
            <TableColumn key={col.key}>{col.label}</TableColumn>
          ))}
        </TableHeader>
        <TableBody items={paginatedFollows} emptyContent={strings.emptyState}>
          {(follow) => {
            const topicName =
              localize({ lang, object: follow.topic, key: "name" }) ??
              follow.topic?.name_en ??
              follow.topic?.name_ar ??
              "—";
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
      {follows.length > PAGE_SIZE && (
        <PaginationComponent
          totalRecords={follows.length}
          page={page}
          pageSize={PAGE_SIZE}
          setPage={setPage}
        />
      )}
    </div>
  );
}
