import {
  Avatar,
  type AvatarPerson,
  type AvatarSize,
} from '@/components/ui';
import { cn } from '@/lib/cn';

export function WorkspaceAvatarStack({
  people,
  size = 'md',
  className,
}: {
  people: AvatarPerson[];
  size?: AvatarSize;
  className?: string;
}) {
  return (
    <div className={cn('flex items-center', className)}>
      {people.map((person, index) => (
        <Avatar
          key={`${person.initials}-${index}`}
          initials={person.initials}
          tone={person.tone}
          size={size}
          className={cn(
            'border-2 border-white leading-[1.5]',
            index > 0 && '-ml-2.5'
          )}
        />
      ))}
    </div>
  );
}
