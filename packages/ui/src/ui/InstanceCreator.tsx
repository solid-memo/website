// SPDX-FileCopyrightText: 2026 Anton Wiklund and Solid Memo contributors
//
// SPDX-License-Identifier: MIT

import { useState } from "preact/hooks";
import type { RegistrationOptions, RegistrationTarget } from "@solid-memo/domain/instance";
import type { Storage } from "@solid-memo/domain/storage";
import { ErrorMessage } from "./ErrorMessage";
import { useI18n, type ErrorText } from "./i18n";
import { Loading } from "./Loading";
import { RegistrationTargetChooser } from "./RegistrationTargetChooser";

export function InstanceCreator({
  storage,
  options,
  readingOptions = false,
  busy,
  error,
  onCreate,
  backHref,
}: {
  storage: Storage;
  /** null while the registration options are being read, or could not be. */
  options: RegistrationOptions | null;
  /**
   * They are being read: Create waits for them. They come in above it, with
   * what there is to choose from and to warn of, so it moves as they do, and
   * a click made just then would miss it.
   */
  readingOptions?: boolean;
  busy: boolean;
  error: ErrorText | null;
  onCreate: (args: {
    containerUrl: string;
    name: string;
    registrationTarget: RegistrationTarget;
  }) => void;
  /** URL of the instance picker, where Back goes. */
  backHref: string;
}) {
  const { t } = useI18n();
  const [name, setName] = useState("");
  const [containerUrl, setContainerUrl] = useState(`${storage.url}solid-memo/main/`);
  const [target, setTarget] = useState<RegistrationTarget>("private");

  function handleSubmit(event: Event) {
    event.preventDefault();
    if (readingOptions) return;
    onCreate({
      containerUrl: containerUrl.trim(),
      name: name.trim(),
      registrationTarget: target,
    });
  }

  return (
    <section>
      <h2>{t("instanceCreator.heading")}</h2>
      {/* First-time users land here without passing the picker, so the
          definition of an instance is repeated. */}
      <p class="hint">{t("instancePicker.intro")}</p>
      <form onSubmit={handleSubmit}>
        <label for="instance-name">{t("instanceCreator.name")}</label>
        <input
          id="instance-name"
          type="text"
          placeholder={t("instanceCreator.namePlaceholder")}
          value={name}
          onInput={(e) => setName(e.currentTarget.value)}
          required
          disabled={busy}
        />
        <label for="instance-container">{t("instanceCreator.location")}</label>
        <input
          id="instance-container"
          type="url"
          aria-describedby="instance-container-hint"
          value={containerUrl}
          onInput={(e) => setContainerUrl(e.currentTarget.value)}
          required
          disabled={busy}
        />
        <span id="instance-container-hint" class="hint">
          {t("instanceCreator.locationHint")}
        </span>
        <RegistrationTargetChooser options={options} value={target} onChange={setTarget} />
        {readingOptions && <Loading label={t("instanceCreator.readingOptions")} />}
        <button type="submit" disabled={busy} aria-disabled={readingOptions}>
          {t("instanceCreator.create")}
        </button>
        <a class="button" href={backHref}>
          {t("instanceCreator.back")}
        </a>
      </form>
      <ErrorMessage error={error} />
    </section>
  );
}
