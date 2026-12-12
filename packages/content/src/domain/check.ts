import { assessmentPathIssues, templateAudienceIssues } from "./audience.ts";
import { contactValidityIssues, flagReferenceIssues } from "./care.ts";
import { effectiveSefirotMap, jewishBlockIssues, jewishReferenceIssues, sefirotLinkIssues } from "./cabala.ts";
import { encounterIssues } from "./encounters.ts";
import { inputModeIssues } from "./input-modes.ts";
import { bossDayIssues, bossFrameIssues, bossLossFieldIssues, chanceFieldIssues, discoveryIssues, gameNameIssues, worldIssues } from "./game.ts";
import { forgivenessIssues, isForgivenessDay } from "./forgiveness.ts";
import { guideIssues } from "./guides.ts";
import { plateIssues, segmentIssues } from "./journey.ts";
import { pathLookIssues } from "./path-look.ts";
import { dedupeSchemaIssues, error, warning, type Issue } from "./issues.ts";
import { dayKey, loadModel, optionalBlockKey, type ContentModel, type ParsedFile, type UiSourceFile } from "./model.ts";
import {
  dayLinkIssues,
  difficultyLevelIssues,
  freeTextIssues,
  gateIssues,
  keyVersePresenceIssues,
  lessonIssues,
  missionIssues,
  noCostVariantIssues,
  pathIssues,
  promiseIssues,
  referenceIssues,
  storyIssues,
  templateLevelIssues,
  templateLockIssues,
  topicIssues,
} from "./rules.ts";
import { domainIssues, signatureIssues, type SignableBlock } from "./signatures.ts";
import { contentSegments, termIssues, uiSegments } from "./terms.ts";

export interface CheckInput {
  /** Parsed files under content/ (paths relative to the repository root). */
  readonly files: readonly ParsedFile[];
  /** Interface sources under apps/web and packages/ui, for the term lint. */
  readonly ui: readonly UiSourceFile[];
  /** Local date, YYYY-MM-DD. The domain never reads the clock. */
  readonly today: string;
  /** True when the change being checked touches content/ (RF-23 CA2). */
  readonly contentChanged: boolean;
}

export interface CheckResult {
  readonly model: ContentModel;
  readonly issues: Issue[];
  /** RN-93: value of the `sefirot_map` flag the production build may use. */
  readonly sefirotMapEnabled: boolean;
}

/** Runs every publication rule of E4 over content/ and the interface strings. */
export function checkContent(input: CheckInput): CheckResult {
  const issues: Issue[] = [];
  const model = loadModel(input.files, issues);
  const reviewers = model.reviewers;
  const config = model.config;

  // Rules on raw files: they name the rule even when the schema also fails.
  issues.push(
    ...gateIssues(input.files),
    ...sefirotLinkIssues(input.files),
    ...noCostVariantIssues(input.files),
    ...keyVersePresenceIssues(input.files),
    ...freeTextIssues(input.files, model),
    ...referenceIssues(input.files, model),
    ...jewishReferenceIssues(input.files, model),
    ...chanceFieldIssues(input.files),
    ...bossLossFieldIssues(input.files),
    ...discoveryIssues(input.files),
    ...bossDayIssues(input.files, model),
    ...worldIssues(model),
    ...inputModeIssues(model),
    ...encounterIssues(model),
  );

  const block = (file: string, value: SignableBlock & { topics: readonly string[] }, kind: string) => {
    issues.push(...domainIssues(file, value, kind, config), ...signatureIssues(file, value, reviewers), ...topicIssues(file, value.topics, model));
  };

  issues.push(...pathIssues(model), ...pathLookIssues(model), ...dayLinkIssues(model), ...difficultyLevelIssues(model), ...gameNameIssues(model), ...segmentIssues(model), ...plateIssues(model));
  for (const day of model.days) {
    block(day.file, day.value, "day");
    if (day.value.kind !== "lesson") continue;
    const lesson = { file: day.file, value: day.value };
    issues.push(...lessonIssues(lesson, model), ...bossFrameIssues(day.file, day.value), ...promiseIssues(day.file, day.value, day.value), ...jewishBlockIssues(lesson, model));
    const mission = model.missions.get(day.value.mission);
    const ref = day.value.optional_block;
    const optional = ref ? model.optionalBlocks.get(optionalBlockKey(ref.kind, ref.ref)) : undefined;
    if (isForgivenessDay(day.value, mission?.value, optional?.value)) {
      issues.push(...forgivenessIssues(lesson, mission, optional, config?.slice_days ?? []));
    }
  }
  for (const mission of model.missions.values()) {
    block(mission.file, mission.value, "mission");
    issues.push(...missionIssues(mission));
  }
  for (const { file, value } of model.optionalBlocks.values()) {
    block(file, value.block, value.kind);
    issues.push(...promiseIssues(file, value.block, value.block));
    if (value.kind === "story") issues.push(...storyIssues(file, value.block, model));
  }
  for (const { file, value } of model.words.values()) {
    block(file, value, "word");
    issues.push(...promiseIssues(file, value, value));
    const day = model.days.find((d) => d.value.path === value.path && d.value.day_number === value.day_number);
    if (!day || day.value.kind !== "lesson") issues.push(error(file, "F-20", `não há Dia de lição ${value.day_number} em ${value.path} para esta Palavra do Mestre`, "day_number"));
  }
  // F-20: every lesson Day closes with the Palavra do Mestre. Missing is a warning while the content is being written.
  for (const day of model.days) {
    if (day.value.kind === "lesson" && !model.words.has(dayKey(day.value.path, day.value.day_number))) {
      issues.push(warning(day.file, "F-20", `falta a Palavra do Mestre: content/words/${day.value.path}/${String(day.value.day_number).padStart(2, "0")}.yaml`));
    }
  }
  for (const { file, value } of model.circles.values()) block(file, value, "circle");
  for (const { file, value } of model.treasures.values()) block(file, value, "treasure");
  for (const { file, value } of model.guides.values()) block(file, value, "guide");
  issues.push(...guideIssues(model));
  model.templates.forEach(({ file, value }) => block(file, value, "template"));
  if (model.flags) block(model.flags.file, model.flags.value, "care");
  if (model.forgiveness) block(model.forgiveness.file, model.forgiveness.value, "care");
  if (model.flags) issues.push(...flagReferenceIssues(model.flags.file, model.flags.value, model.contacts?.value));
  if (model.contacts) issues.push(...contactValidityIssues(model.contacts.file, model.contacts.value, input.today, input.contentChanged));
  issues.push(...templateLockIssues(model), ...templateLevelIssues(model));
  issues.push(...templateAudienceIssues(model), ...assessmentPathIssues(model));

  const sefirot = effectiveSefirotMap(model, reviewers);
  issues.push(...sefirot.issues);

  if (model.terms) {
    const segments = [...contentSegments(input.files), ...uiSegments(input.ui)];
    const adultDayFiles = new Set(
      model.days.filter((day) => model.paths.get(day.value.path)?.value.audience.every((band) => band === "adult")).map((day) => day.file),
    );
    issues.push(...termIssues(model.terms.value, segments, input.ui, input.files, reviewers, { adultDayFiles }));
  }

  return { model, issues: dedupeSchemaIssues(issues), sefirotMapEnabled: sefirot.enabled };
}
