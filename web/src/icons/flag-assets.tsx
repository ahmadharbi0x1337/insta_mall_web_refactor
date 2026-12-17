/*
Pseudocode:
Objective: expose language flags without relying on TypeScript SVG module resolution.
Input: standard SVG icon props and the configured static-site base path.
Process: render the unchanged bundled flag artwork through an SVG image element.
Output: typed flag components compatible with the existing language selector.
*/
import type { SVGProps } from "react";

type FlagAssetProps = SVGProps<SVGSVGElement>;

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const createFlagIcon = (asset: string) => {
  const FlagAssetIcon = (props: FlagAssetProps) => (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <image href={`${basePath}/images/flags/${asset}`} width="24" height="24" preserveAspectRatio="xMidYMid meet" />
    </svg>
  );

  return FlagAssetIcon;
};

export const DeFlagIcon = createFlagIcon("flag-de.svg");
export const EsFlagIcon = createFlagIcon("flag-es.svg");
export const SaFlagIcon = createFlagIcon("flag-sa.svg");
export const UsFlagIcon = createFlagIcon("flag-us.svg");
