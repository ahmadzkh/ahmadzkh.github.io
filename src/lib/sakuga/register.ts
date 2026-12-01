import "./button.js";
import "./tabs.js";
import "./toast.js";
import "./tooltip.js";
import "./progress.js";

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

export interface SakugaProgressElement extends HTMLElement {
  readonly value: number;
  readonly done: boolean;
  set: (value: number, instant?: boolean) => void;
  reset: () => void;
}
