import {
  Badge,
  CoverCircle,
  FlagChip,
  PodCover,
  ProgressBar,
} from '@/components/ui';
import { IconBox } from '@/components/ui/IconBox';

export function HeroCollage() {
  return (
    <div
      aria-hidden="true"
      className="relative hidden h-[520px] w-[520px] flex-none lg:block"
    >
      {/* Pod preview card */}
      <div className="glass absolute left-0 top-[10px] flex w-[370px] flex-col gap-3 rounded-[24px] p-5">
        <PodCover tone="white" className="h-[110px]">
          <CoverCircle
            tone="blue"
            className="right-[-30px] top-[-40px] h-[150px] w-[150px]"
          />
          <CoverCircle
            tone="orange"
            className="bottom-[-20px] left-6 h-[70px] w-[70px]"
          />
        </PodCover>

        <div className="flex items-center justify-between gap-3">
          <Badge variant="blue" size="tag">
            Creator Pod
          </Badge>
          <FlagChip city="Addis Ababa" variant="grey" size="tag" />
        </div>

        <h3 className="text-h4 text-ink">
          FaceCut: a faceless short-video studio
        </h3>

        <div className="flex flex-wrap gap-2">
          <Badge variant="orange" size="tag">
            Short-form editor
          </Badge>
          <Badge variant="orange" size="tag">
            Scriptwriter
          </Badge>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-small text-muted">2 open roles</span>
          <span className="text-small font-bold text-blue">Rev-share</span>
        </div>
      </div>

      {/* Accepted applicant toast */}
      <div className="glass absolute right-0 top-[150px] flex w-[290px] items-center gap-3 rounded-[20px] bg-white/[0.82] p-4">
        <IconBox icon="check" tone="green" />
        <div className="flex flex-col">
          <span className="text-small font-bold text-ink">
            Selam joined as Scriptwriter
          </span>
          <span className="text-caption text-muted">
            Added to the Pod group chat
          </span>
        </div>
      </div>

      {/* Match score card */}
      <div className="glass absolute bottom-[30px] left-10 flex w-[300px] flex-col gap-2 rounded-[20px] bg-white/[0.82] p-4">
        <div className="flex items-center justify-between">
          <span className="text-small font-bold text-ink">Match for you</span>
          <span className="text-[22px] font-extrabold leading-none text-blue">
            94%
          </span>
        </div>
        <ProgressBar value={94} label="Match score" />
        <span className="text-caption text-muted">
          Premiere Pro, CapCut and faceless reels fit this role
        </span>
      </div>

      {/* Sprint status pill */}
      <div className="glass-ink absolute bottom-0 right-5 flex items-center gap-2 rounded-[16px] px-3 py-2.5">
        <span className="inline-block h-[9px] w-[9px] shrink-0 rounded-full bg-orange" />
        <span className="text-small font-bold text-white">
          14-day sprint started
        </span>
      </div>
    </div>
  );
}
