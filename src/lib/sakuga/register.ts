import "./button.js";
import "./tabs.js";
import "./toast.js";
import "./tooltip.js";

export interface SakugaButtonElement extends HTMLElement {
  disabled: boolean;
  done: () => void;
}

export interface SakugaTabsElement extends HTMLElement {
  selected: number;
  readonly value: string;
}

export interface SakugaToastElement extends HTMLElement {
  readonly open: boolean;
  show: (message: string) => void;
  hide: () => void;
}

export interface SakugaTooltipElement extends HTMLElement {
  readonly open: boolean;
  show: (on?: boolean) => void;
  hide: () => void;
}
