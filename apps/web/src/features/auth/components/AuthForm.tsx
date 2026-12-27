'use client';

import { useRouter } from 'next/navigation';
import { useState, type FormEvent } from 'react';

import { Button, Icon, Input } from '@/components/ui';
import { getBrowserLocale } from '@/i18n';

import { saveOnboardingDraft } from '@/lib/onboarding-draft';

import { AuthApiError, loginRequest, signupRequest } from '../api';
import { authCopy, DEFAULT_COUNTRY_CODE, socialProviders } from '../data';
import { postAuthHref } from '../routes';
import { saveAuthSession } from '../storage';
import type { AuthMode, BuilderPath } from '../types';
import { validateAuthForm, type AuthFieldErrors } from '../validation';

const FIELD_IDS = {
  fullName: 'auth-full-name',
  identifier: 'auth-identifier',
  password: 'auth-password',
} as const;

export function AuthForm({
  mode,
  path,
}: {
  mode: AuthMode;
  path?: BuilderPath;
}) {
  const isSignup = mode === 'signup';
  const copy = authCopy[mode];
  const router = useRouter();

  const [fullName, setFullName] = useState('');
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [fieldErrors, setFieldErrors] = useState<AuthFieldErrors>({});
  const [formError, setFormError] = useState('');
  const [notice, setNotice] = useState('');
  const [pending, setPending] = useState(false);

  function clearFieldError(field: keyof AuthFieldErrors) {
    setFieldErrors((previous) =>
      previous[field] ? { ...previous, [field]: undefined } : previous
    );
    setFormError('');
    setNotice('');
  }

  function handleProviderClick(provider: (typeof socialProviders)[number]) {
    setFieldErrors({});
    setFormError('');
    setNotice(provider.comingSoonMessage);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;

    const errors = validateAuthForm(mode, { fullName, identifier, password });
    setFieldErrors(errors);
    setFormError('');
    setNotice('');

    const firstInvalidField = errors.fullName
      ? FIELD_IDS.fullName
      : errors.identifier
        ? FIELD_IDS.identifier
        : errors.password
          ? FIELD_IDS.password
          : null;

    if (firstInvalidField) {
      window.requestAnimationFrame(() => {
        document.getElementById(firstInvalidField)?.focus();
      });
      return;
    }

    const email = identifier.trim();
    const language = getBrowserLocale();

    setPending(true);
    try {
      const tokens = isSignup
        ? await signupRequest({
            email,
            password,
            country_code: DEFAULT_COUNTRY_CODE,
            language,
          })
        : await loginRequest({ email, password });

      saveAuthSession(tokens);

      if (isSignup) {
        saveOnboardingDraft({
          fullName: fullName.trim(),
          email,
          countryCode: DEFAULT_COUNTRY_CODE,
          language,
          ...(path ? { path } : {}),
        });
      }

      router.push(postAuthHref(mode, path));
    } catch (error) {
      const message =
        error instanceof AuthApiError
          ? error.message
          : 'Something went wrong. Try again.';
      setFormError(message);
      setPending(false);
    }
  }

  return (
    <>
      <div className="flex flex-col gap-2">
        {socialProviders.map((provider) => (
          <Button
            key={provider.id}
            type="button"
            variant="light"
            className="w-full"
            disabled={pending}
            onClick={() => handleProviderClick(provider)}
          >
            <Icon name={provider.icon} size={20} />
            {provider.label}
          </Button>
        ))}

        {notice ? (
          <p
            role="status"
            className="rounded-[12px] bg-blue-50 px-3.5 py-2.5 text-small font-semibold text-blue"
          >
            {notice}
          </p>
        ) : null}
      </div>

      <div className="flex items-center gap-3">
        <span aria-hidden="true" className="h-px flex-1 bg-line" />
        <span className="text-caption text-muted">or with email</span>
        <span aria-hidden="true" className="h-px flex-1 bg-line" />
      </div>

      <form
        onSubmit={handleSubmit}
        noValidate
        aria-busy={pending}
        className="flex flex-col gap-5"
      >
        {isSignup ? (
          <Input
            id={FIELD_IDS.fullName}
            name="fullName"
            label="Full name"
            autoComplete="name"
            placeholder="Hana Tadesse"
            value={fullName}
            onChange={(event) => {
              setFullName(event.target.value);
              clearFieldError('fullName');
            }}
            error={fieldErrors.fullName}
            disabled={pending}
            required
          />
        ) : null}

        <Input
          id={FIELD_IDS.identifier}
          name="identifier"
          label="Email or phone"
          type="text"
          inputMode="email"
          autoComplete="username"
          placeholder="you@example.com or +251 9"
          value={identifier}
          onChange={(event) => {
            setIdentifier(event.target.value);
            clearFieldError('identifier');
          }}
          error={fieldErrors.identifier}
          disabled={pending}
          required
        />

        <Input
          id={FIELD_IDS.password}
          name="password"
          label="Password"
          type="password"
          autoComplete={isSignup ? 'new-password' : 'current-password'}
          placeholder={copy.passwordPlaceholder}
          value={password}
          onChange={(event) => {
            setPassword(event.target.value);
            clearFieldError('password');
          }}
          hint={copy.passwordHint}
          error={fieldErrors.password}
          disabled={pending}
          required
        />

        {formError ? (
          <p
            role="alert"
            className="rounded-[12px] border border-orange-100 bg-orange-50 px-3.5 py-2.5 text-small font-semibold text-orange-text"
          >
            {formError}
          </p>
        ) : null}

        <Button
          type="submit"
          variant="primary"
          size="large"
          className="w-full"
          disabled={pending}
        >
          {pending ? copy.submittingLabel : copy.submitLabel}
        </Button>

        <p className="text-center text-caption text-muted">{copy.terms}</p>
      </form>
    </>
  );
}
