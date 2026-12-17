/*
Pseudocode:
Objective: describe static asset modules imported through the SVGR webpack rule.
Input: SVG imports from the icon barrel.
Process: expose each SVG as a typed React component for TypeScript and CI environments.
Output: stable type resolution without changing runtime bundling.
*/
import type { JSX, SVGProps } from "react";

declare module "*.svg" {
  const SvgComponent: (props: SVGProps<SVGSVGElement>) => JSX.Element;
  export default SvgComponent;
}
