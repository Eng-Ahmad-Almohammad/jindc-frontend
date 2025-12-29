"use client";

import { DatasetModal } from "@/components";
import { useGetDatasets } from "@/hooks";
import { Skeleton, useDisclosure } from "@heroui/react";
import { paginationLimit } from "@workspace/constants";
import React from "react";

interface DatasetsListingsProps {
  type: "published" | "unpublished";
}

export function DatasetsListings({ type }: DatasetsListingsProps) {
  const { isPending, isRefetching } = useGetDatasets({ type });
  const { onOpenChange, onClose, isOpen } = useDisclosure();
  // const [selectedDataset, setSelectedDataset] = useState<Dataset | null>(null);

  return (
    <menu className="grid grid-cols-2 gap-4 p-5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
      {(isPending || isRefetching) && (
        <>
          {Array.from({ length: paginationLimit.datasets }).map((_, index) => (
            <Skeleton key={index} className="min-h-32 rounded-lg" />
          ))}
        </>
      )}

      {/* {data?.results?.length === 0 && (
        <p className="col-span-full mx-auto my-10">{empty?.datasets}</p>
      )}

      {data?.results?.map((dataset) => (
        <DatasetCard key={dataset?.id} dataset={dataset} />
      ))} */}

      <DatasetModal
        isOpen={isOpen}
        onOpenChange={onOpenChange}
        onClose={onClose}
        // dataset={selectedDataset}
      />
    </menu>
  );
}
