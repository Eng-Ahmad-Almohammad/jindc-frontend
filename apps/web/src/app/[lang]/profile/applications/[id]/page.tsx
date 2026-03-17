import { apiGet } from "@/api";
import { ApplicationDetails } from "@/components";
import { BASE_BACKEND_API } from "@/constants";
import { BackendEndpoints } from "@workspace/constants";
import { CitizenApplication, PageCustomProps } from "@workspace/types";

export default async function ProfileApplicationDetailsPage({
  params,
}: PageCustomProps<{ id: string }>) {
  const { id, lang } = await params;

  const response = await apiGet<CitizenApplication>({
    baseUrl: BASE_BACKEND_API,
    endpoint: BackendEndpoints.GET_APPLICATION_DETAILS,
    lang,
    endpointReplacements: { APPLICATION_ID: id },
  });

  return (
    <ApplicationDetails application={response?.data ?? null} hideHero />
  );
}
