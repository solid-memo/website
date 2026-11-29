// SPDX-FileCopyrightText: 2026 Anton Wiklund and Solid Memo contributors
//
// SPDX-License-Identifier: MIT

import { isGuestUrl } from "@solid-memo/domain/guest";
import type { Instance } from "@solid-memo/domain/instance";
import { MenuExternalLink, MenuGroup, MenuLink } from "./ActionsMenu";
import type { MastheadNav } from "./MastheadActions";
import { useI18n } from "./i18n";
import { routeToHash, statisticsHref, studioHref } from "./router";

/**
 * What the open instance adds to the masthead: its pages used often
 * (Statistics, the Studio) as links in it, and in its menu, under the
 * instance's name, those used now and then (Preferences, its folder in
 * the Pod, Switch instance). Every way to another page is a link, so it
 * can be opened in a new tab and is listed with the page's links.
 */
export function instanceNav(instance: Instance): MastheadNav {
  return {
    links: <InstanceLinks instance={instance} />,
    menu: <InstanceMenu instance={instance} />,
  };
}

function InstanceLinks({ instance }: { instance: Instance }) {
  const { t } = useI18n();
  return (
    <nav class="masthead-nav" aria-label={t("masthead.label")}>
      <a class="button" href={statisticsHref(instance.url)}>
        {t("masthead.statistics")}
      </a>
      <a class="button" href={studioHref(instance.url)}>
        {t("masthead.studio")}
      </a>
    </nav>
  );
}

/** A guest's instance is kept in this browser, with no folder in a Pod to open. */
function InstanceMenu({ instance }: { instance: Instance }) {
  const { t } = useI18n();
  return (
    <MenuGroup label={instance.name}>
      <MenuLink href={routeToHash({ screen: "preferences", instanceUrl: instance.url })}>
        {t("masthead.preferences")}
      </MenuLink>
      {!isGuestUrl(instance.url) && (
        <MenuExternalLink url={instance.url}>{t("masthead.openInPod")}</MenuExternalLink>
      )}
      <MenuLink href={routeToHash({ screen: "instancePicker" })}>{t("masthead.switch")}</MenuLink>
    </MenuGroup>
  );
}
