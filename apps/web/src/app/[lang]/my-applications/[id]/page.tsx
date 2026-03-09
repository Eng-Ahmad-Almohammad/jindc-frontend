import { ApplicationDetailsClient } from "@/components";

export default function ApplicationDetailsPage({
  params,
}: {
  params: { id: string };
}) {
  return <ApplicationDetailsClient id={params.id} />;
}
