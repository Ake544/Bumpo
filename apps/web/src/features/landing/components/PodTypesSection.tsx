import { Badge, Button, CoverCircle, PodCover } from '@/components/ui';

import { podTypes } from '../data';

function TypeCover({ type }: { type: (typeof podTypes)[number]['id'] }) {
  if (type === 'startup') {
    return (
      <PodCover tone="blue" className="h-[132px]">
        <CoverCircle
          tone="orange"
          className="right-5 top-[-30px] h-[120px] w-[120px]"
        />
      </PodCover>
    );
  }

  if (type === 'creator') {
    return (
      <PodCover tone="orange" className="h-[132px]">
        <CoverCircle
          tone="ink"
          className="left-5 top-[30px] h-[120px] w-[120px]"
        />
      </PodCover>
    );
  }

  return (
    <PodCover tone="ink" className="h-[132px]">
      <CoverCircle
        tone="blue"
        className="bottom-[-30px] right-[30px] h-[120px] w-[120px]"
      />
    </PodCover>
  );
}

export function PodTypesSection() {
  return (
    <section id="pods" className="container-page scroll-mt-6 pt-24">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h2 className="text-h2">Three kinds of Pod</h2>
        <Button href="/feed" variant="light">
          Browse open Pods
        </Button>
      </div>

      <div className="mt-6 grid gap-5 md:grid-cols-3">
        {podTypes.map((pod) => (
          <article
            key={pod.id}
            className="flex flex-col gap-3 rounded-lg border border-line bg-white p-5 shadow-card"
          >
            <TypeCover type={pod.id} />
            <Badge variant={pod.badgeVariant} size="tag" className="self-start">
              {pod.badge}
            </Badge>
            <h3 className="text-h4">{pod.title}</h3>
            <p className="text-small text-muted">{pod.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
