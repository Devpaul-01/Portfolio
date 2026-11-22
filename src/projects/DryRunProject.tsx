/**
 * DryRunProject — §06 of the portfolio.
 *
 * Same pattern as LlmGatewayProject.tsx: a fragment that renders the
 * case-study sections in order. Section ids are all prefixed `dryrun-`
 * because the LedgerRule scroll tracker depends on them, and the order here
 * must match dryRunSectionIds in content/sectionIds.ts.
 */
import DryRunHero from "../sections/dryrun/DryRunHero";
import DryRunProblem from "../sections/dryrun/DryRunProblem";
import DryRunTour from "../sections/dryrun/DryRunTour";
import DryRunArchitecture from "../sections/dryrun/DryRunArchitecture";
import DryRunStories from "../sections/dryrun/DryRunStories";
import DryRunTests from "../sections/dryrun/DryRunTests";
import DryRunLimits from "../sections/dryrun/DryRunLimits";
import DryRunClosing from "../sections/dryrun/DryRunClosing";

export default function DryRunProject() {
  return (
    <>
      <DryRunHero />
      <DryRunProblem />
      <DryRunTour />
      <DryRunArchitecture />
      <DryRunStories />
      <DryRunTests />
      <DryRunLimits />
      <DryRunClosing />
    </>
  );
}
