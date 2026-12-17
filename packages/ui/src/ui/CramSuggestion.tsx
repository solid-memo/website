// SPDX-FileCopyrightText: 2026 Anton Wiklund and Solid Memo contributors
//
// SPDX-License-Identifier: MIT

import { useId, useState } from "preact/hooks";
import type { UseCases } from "@solid-memo/application/useCases";
import type { Instance } from "@solid-memo/domain/instance";
import { studyDayOf } from "@solid-memo/domain/scheduling";
import { useCardProgress } from "./CardProgressContainer";
import { DISMISSED_DAY } from "./DailyMessage";
import { isPickedDay } from "./dailyMessages";
import { useDeviceValues } from "./deviceValues";
import { leechesOf } from "./HardestCards";
import { useI18n } from "./i18n";
import { CloseIcon } from "./icons";
import { usePanelFocus } from "./panelFocus";
import { cramHref } from "./router";

/** The key the day the suggestion to cram was put away on is kept under. */
export const CRAM_SUGGESTION_DISMISSED_KEY = "solid-memo:cramSuggestionDismissed";

/** The days are dealt in blocks of this many, one day of each suggesting a cram. */
export const DAYS_PER_CRAM_SUGGESTION = 4;

/**
 * A suggestion to cram the leeches, under today's strip: how many there
 * are, that cramming changes no due date, a link to the cram of every
 * deck's leeches, and a button that puts it away for the rest of the
 * day. A landmark named for what it is, not a heading; it takes no
 * focus, and when it is put away holding focus, focus goes to the
 * screen's first heading (usePanelFocus).
 */
export function CramSuggestion({
  leeches,
  href,
  onDismiss,
}: {
  leeches: number;
  href: string;
  onDismiss: () => void;
}) {
  const { t } = useI18n();
  const ref = usePanelFocus<HTMLElement>(false);
  const hintId = useId();
  return (
    <aside ref={ref} class="cram-suggestion" aria-label={t("cramSuggestion.label")}>
      <div>
        <p>{t("cramSuggestion.text", { count: leeches })}</p>
        <p class="hint" id={hintId}>
          {t("cramSuggestion.hint")}
        </p>
        <p>
          <a class="button" href={href} aria-describedby={hintId}>
            {t("cramSuggestion.link")}
          </a>
        </p>
      </div>
      <button
        class="icon"
        aria-label={t("cramSuggestion.dismiss")}
        title={t("cramSuggestion.dismiss")}
        onClick={onDismiss}
      >
        <CloseIcon />
      </button>
    </aside>
  );
}

/**
 * The suggestion to cram the leeches of every deck (CramSuggestion), on
 * about one day in DAYS_PER_CRAM_SUGGESTION (isPickedDay), apart from
 * the day's message, so both may come the same day, and only while
 * there's a leech: the cards' progress (useCardProgress, the cram's own
 * read) is read on those days alone. Unless it was put away today on
 * this device: the day it was put away on is kept
 * (CRAM_SUGGESTION_DISMISSED_KEY). The day is the device's calendar
 * day, taken once a mount.
 */
export function CramSuggestionContainer({
  useCases,
  instance,
  now = () => new Date(),
}: {
  useCases: UseCases;
  instance: Instance;
  now?: () => Date;
}) {
  const dismissed = useDeviceValues().deviceValue(CRAM_SUGGESTION_DISMISSED_KEY, DISMISSED_DAY);
  const [day] = useState(() => studyDayOf(now(), 0));
  const [shown, setShown] = useState(
    () => isPickedDay(day, DAYS_PER_CRAM_SUGGESTION) && dismissed.read() !== day,
  );
  const progress = useCardProgress(useCases, instance, undefined, shown);
  const leeches = progress.data === undefined ? 0 : leechesOf(progress.data.decks).length;
  if (!shown || leeches === 0) return null;
  return (
    <CramSuggestion
      leeches={leeches}
      href={cramHref(instance.url)}
      onDismiss={() => {
        dismissed.write(day);
        setShown(false);
      }}
    />
  );
}
