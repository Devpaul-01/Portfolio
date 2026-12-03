/**
 * PlayAgentProject — §07 of the portfolio.
 *
 * Same pattern as DryRunProject.tsx: a fragment that renders the case-study
 * sections in order. Section ids are all prefixed `playagent-` because the
 * LedgerRule scroll tracker depends on them, and the order here must match
 * playAgentSectionIds in content/sectionIds.ts.
 */
import PlayAgentHero from "../sections/playagent/PlayAgentHero";
import PlayAgentProblem from "../sections/playagent/PlayAgentProblem";
import PlayAgentArchitecture from "../sections/playagent/PlayAgentArchitecture";
import PlayAgentStories from "../sections/playagent/PlayAgentStories";
import PlayAgentTests from "../sections/playagent/PlayAgentTests";
import PlayAgentLimits from "../sections/playagent/PlayAgentLimits";
import PlayAgentClosing from "../sections/playagent/PlayAgentClosing";

export default function PlayAgentProject() {
  return (
    <>
      <PlayAgentHero />
      <PlayAgentProblem />
      <PlayAgentArchitecture />
      <PlayAgentStories />
      <PlayAgentTests />
      <PlayAgentLimits />
      <PlayAgentClosing />
    </>
  );
}
