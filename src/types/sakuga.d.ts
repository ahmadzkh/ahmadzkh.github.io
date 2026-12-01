import type { DetailedHTMLProps, HTMLAttributes, ReactNode } from "react";
import type {
  SakugaButtonElement,
  SakugaProgressElement,
  SakugaTabsElement,
  SakugaToastElement,
  SakugaTooltipElement,
} from "../lib/sakuga/register";

declare module "react" {
  namespace JSX {
    interface IntrinsicElements {
      "sakuga-button": DetailedHTMLProps<
        HTMLAttributes<SakugaButtonElement> & {
          variant?: "primary" | "secondary";
          disabled?: boolean;
          children?: ReactNode;
        },
        SakugaButtonElement
      >;
      "sakuga-tabs": DetailedHTMLProps<
        HTMLAttributes<SakugaTabsElement> & {
          label?: string;
          selected?: number | string;
          children?: ReactNode;
        },
        SakugaTabsElement
      >;
      "sakuga-toast": DetailedHTMLProps<
        HTMLAttributes<SakugaToastElement>,
        SakugaToastElement
      >;
      "sakuga-tooltip": DetailedHTMLProps<
        HTMLAttributes<SakugaTooltipElement> & {
          text?: string;
          label?: string;
          children?: ReactNode;
        },
        SakugaTooltipElement
      >;
      "sakuga-progress": DetailedHTMLProps<
        HTMLAttributes<SakugaProgressElement> & {
          value?: number | string;
          label?: string;
        },
        SakugaProgressElement
      >;
    }
  }
}

export {};
