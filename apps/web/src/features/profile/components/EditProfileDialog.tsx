'use client';

import { useEffect, useRef, useState } from 'react';

import { Button } from '@/components/ui';

import { PROFILE_COPY, type ProfileModel } from '../profile-data';

const DIALOG_TITLE_ID = 'profile-edit-dialog-title';
const DIALOG_DESC_ID = 'profile-edit-dialog-desc';
const NAME_INPUT_ID = 'profile-edit-name';
const HEADLINE_INPUT_ID = 'profile-edit-headline';
const CITY_INPUT_ID = 'profile-edit-city';

const inputClasses =
  'block h-12 w-full rounded-[12px] border border-line bg-white px-3.5 text-[15px] leading-[1.5] text-ink placeholder:text-muted focus:border-blue focus:outline-none focus:ring-1 focus:ring-blue';

export function EditProfileDialog({
  profile,
  onClose,
  onSubmit,
}: {
  profile: Pick<ProfileModel, 'name' | 'headline' | 'city'>;
  onClose: () => void;
  onSubmit: (edits: {
    name: string;
    headline: string;
    city: string;
  }) => void;
}) {
  const [name, setName] = useState(profile.name);
  const [headline, setHeadline] = useState(profile.headline);
  const [city, setCity] = useState(profile.city);
  const dialogRef = useRef<HTMLDivElement>(null);
  const nameInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    nameInputRef.current?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== 'Tab') return;
      const dialog = dialogRef.current;
      if (!dialog) return;
      const focusable = Array.from(
        dialog.querySelectorAll<HTMLElement>(
          'button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
      ).filter((element) => element.offsetParent !== null);
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  const trimmedName = name.trim();
  const trimmedHeadline = headline.trim();
  const trimmedCity = city.trim();
  const canSave = Boolean(trimmedName && trimmedHeadline && trimmedCity);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!canSave) return;
    onSubmit({
      name: trimmedName,
      headline: trimmedHeadline,
      city: trimmedCity,
    });
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-ink/45 p-4 sm:items-center"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={DIALOG_TITLE_ID}
        aria-describedby={DIALOG_DESC_ID}
        className="max-h-[calc(100vh-32px)] w-full max-w-[440px] overflow-y-auto rounded-[20px] border border-line bg-white p-5 shadow-card"
      >
        <h2
          id={DIALOG_TITLE_ID}
          className="text-[17px] font-bold leading-[1.3] text-ink"
        >
          {PROFILE_COPY.edit.title}
        </h2>
        <p
          id={DIALOG_DESC_ID}
          className="mt-1 text-[13.5px] leading-[1.5] text-muted"
        >
          {PROFILE_COPY.edit.description}
        </p>

        <form onSubmit={handleSubmit} className="mt-4 flex flex-col gap-4">
          <div>
            <label
              htmlFor={NAME_INPUT_ID}
              className="mb-1.5 block text-[13px] font-bold leading-[1.5] text-ink"
            >
              {PROFILE_COPY.edit.nameLabel}
            </label>
            <input
              ref={nameInputRef}
              id={NAME_INPUT_ID}
              name="fullName"
              type="text"
              required
              maxLength={60}
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder={PROFILE_COPY.edit.namePlaceholder}
              className={inputClasses}
            />
          </div>

          <div>
            <label
              htmlFor={HEADLINE_INPUT_ID}
              className="mb-1.5 block text-[13px] font-bold leading-[1.5] text-ink"
            >
              {PROFILE_COPY.edit.headlineLabel}
            </label>
            <input
              id={HEADLINE_INPUT_ID}
              name="headline"
              type="text"
              required
              maxLength={120}
              value={headline}
              onChange={(event) => setHeadline(event.target.value)}
              placeholder={PROFILE_COPY.edit.headlinePlaceholder}
              className={inputClasses}
            />
          </div>

          <div>
            <label
              htmlFor={CITY_INPUT_ID}
              className="mb-1.5 block text-[13px] font-bold leading-[1.5] text-ink"
            >
              {PROFILE_COPY.edit.cityLabel}
            </label>
            <input
              id={CITY_INPUT_ID}
              name="city"
              type="text"
              required
              maxLength={60}
              value={city}
              onChange={(event) => setCity(event.target.value)}
              placeholder={PROFILE_COPY.edit.cityPlaceholder}
              className={inputClasses}
            />
          </div>

          <div className="mt-1 grid grid-cols-2 gap-3">
            <Button type="button" variant="light" onClick={onClose}>
              {PROFILE_COPY.edit.cancel}
            </Button>
            <Button type="submit" variant="primary" disabled={!canSave}>
              {PROFILE_COPY.edit.save}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
