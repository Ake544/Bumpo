import { authCopy, builderIntentCopy } from '../data';
import type { AuthMode, BuilderPath } from '../types';
import { AuthForm } from './AuthForm';
import { AuthSegmentedControl } from './AuthSegmentedControl';

export function AuthCard({
  mode,
  path,
}: {
  mode: AuthMode;
  path?: BuilderPath;
}) {
  const copy = authCopy[mode];
  const subtitle = path
    ? mode === 'signup'
      ? builderIntentCopy[path].signupSubtitle
      : builderIntentCopy[path].loginSubtitle
    : copy.subtitle;

  return (
    <div className="glass relative z-10 flex w-full max-w-[480px] flex-col gap-5 rounded-[28px] p-6 sm:p-9">
      <AuthSegmentedControl mode={mode} path={path} />

      <div className="flex flex-col gap-1">
        <h2 className="text-h3 text-ink">{copy.title}</h2>
        <p className="text-small text-muted">{subtitle}</p>
      </div>

      <AuthForm mode={mode} path={path} />
    </div>
  );
}
