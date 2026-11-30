import { Children, Fragment, cloneElement, isValidElement, type ReactElement, type ReactNode } from "react";
import styled, { keyframes } from "styled-components";
import { useInView } from "./useInView";

const rise = keyframes`
  from { transform: translate3d(0, 115%, 0) rotate(7deg); opacity: 0; }
  to   { transform: none; opacity: 1; }
`;

const Root = styled.span`
  .w {
    display: inline-block;
    overflow: hidden;
    vertical-align: top;
    /* room for descenders (g, p, ç) inside the mask */
    padding: 0 0.04em 0.14em;
    margin: 0 -0.04em -0.14em;
  }

  .wi {
    display: inline-block;
    transform: translate3d(0, 115%, 0);
    opacity: 0;
    transform-origin: 0 100%;
  }

  &.on .wi {
    animation: ${rise} 900ms cubic-bezier(0.16, 1, 0.3, 1) both;
    animation-delay: calc(var(--base, 0ms) + var(--i) * var(--stagger, 45ms));
  }
`;

type Props = {
  children: ReactNode;
  /** Force the trigger (e.g. hero waits for the preloader). Defaults to in-view. */
  active?: boolean;
  delay?: number;
  stagger?: number;
};

/**
 * Splits text into words, each sliding up from behind a mask. Inline elements
 * whose child is plain text (e.g. <GradientText>) are split too, cloning the
 * element per word so styling is preserved.
 */
const SplitText = ({ children, active, delay = 0, stagger = 45 }: Props) => {
  const [ref, inView] = useInView<HTMLSpanElement>({ threshold: 0.2 });
  const on = active ?? inView;
  let i = 0;

  const word = (content: ReactNode, key: string) => (
    <span className="w" key={key}>
      <span className="wi" style={{ ["--i" as string]: i++ }}>
        {content}
      </span>
    </span>
  );

  const splitString = (text: string, keyPrefix: string, wrap?: (w: string) => ReactNode) =>
    text.split(/(\s+)/).map((part, idx) =>
      /^\s+$/.test(part) || part === "" ? part : word(wrap ? wrap(part) : part, `${keyPrefix}-${idx}`)
    );

  const walk = (node: ReactNode, keyPrefix: string): ReactNode =>
    Children.map(node, (child, idx) => {
      const key = `${keyPrefix}.${idx}`;
      if (typeof child === "string") return splitString(child, key);
      if (typeof child === "number") return word(child, key);
      if (isValidElement(child)) {
        const el = child as ReactElement<{ children?: ReactNode }>;
        const inner = el.props.children;
        if (typeof inner === "string") {
          return splitString(inner, key, (w) => cloneElement(el, { key: `${key}-${w}` }, w));
        }
        // Fragments: recurse. Anything else animates as a single unit.
        if (el.type === Fragment) return walk(inner, key);
        return word(el, key);
      }
      return child;
    });

  return (
    <Root
      ref={ref}
      className={on ? "on" : ""}
      style={{ ["--base" as string]: `${delay}ms`, ["--stagger" as string]: `${stagger}ms` }}
    >
      {walk(children, "s")}
    </Root>
  );
};

export default SplitText;
