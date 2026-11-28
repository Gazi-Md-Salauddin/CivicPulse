"use client";

import dynamic from "next/dynamic";
import MapLoading from "./MapLoading";
import type { IssueMapProps } from "./types";
import { RefreshCw } from "lucide-react";

const IssueMap = dynamic(
  () => import("./LeafletMap.client").then((module) => module.IssueMapView),
  {
    ssr: false,
    loading: () => <RefreshCw />,
  }
);

export default function IssueMapComponent(props: IssueMapProps) {
  return <IssueMap {...props} />;
}
