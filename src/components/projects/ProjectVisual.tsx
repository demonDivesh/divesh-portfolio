import type { ProjectVisualKind } from "@/data/projects";
import { ExtensionVisual } from "./ExtensionVisual";
import { GatewayVisual } from "./GatewayVisual";
import { TrackerVisual } from "./TrackerVisual";

export function ProjectVisual({ kind }: { kind: ProjectVisualKind }) {
  switch (kind) {
    case "gateway":
      return <GatewayVisual />;
    case "extension":
      return <ExtensionVisual />;
    case "tracker":
      return <TrackerVisual />;
  }
}
