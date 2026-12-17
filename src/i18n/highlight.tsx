import { GradientText } from "../global/styles";

type Highlight = { before: string; highlight: string; after?: string };

/**
 * "before <gradient>highlight</gradient> after" as a plain fragment (not a
 * component) so SplitText can still split it word by word.
 */
export const highlight = ({ before, highlight, after }: Highlight) => (
  <>
    {before} <GradientText>{highlight}</GradientText>
    {after ? ` ${after}` : null}
  </>
);
