import "react";

declare module "react" {
  /** A style may set the CSS variables of app/*.css. */
  interface CSSProperties {
    [variable: `--${string}`]: string | number | undefined;
  }
}
