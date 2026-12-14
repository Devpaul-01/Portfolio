// §08. Section order must match alibisSectionIds in content/sectionIds.ts.
import {
  AlibisDecisions,
  AlibisHero,
  AlibisLimits,
  AlibisSpoilers,
  AlibisTour,
} from "../sections/alibis/AlibisSections";

export default function AlibisProject() {
  return (
    <>
      <AlibisHero />
      <AlibisTour />
      <AlibisDecisions />
      <AlibisSpoilers />
      <AlibisLimits />
    </>
  );
}
