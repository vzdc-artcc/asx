import {ColorOverride} from "@/contexts/AirspaceViewerConfigContext";
import {SectorMapping} from "@/generated/prisma/client";

export const getMappingColor = (eventSplits: boolean, sector: SectorMapping, colorOverrides: ColorOverride[]) => {
    const override = colorOverrides.find(co => co.id === sector.id);
    if (override) {
        return override.color;
    }

    return eventSplits ? sector.eventSplitColor : sector.explorerColor;
}