import type { RouteSectionProps } from '@solidjs/router';
import { useNavigate } from '@solidjs/router';
import {
  type Accessor,
  type JSX,
  createContext,
  createMemo,
  createSignal,
  onMount,
  useContext,
} from 'solid-js';
import { routes } from '../../app/navigation/routes';
import { useBackNavigation } from '../../app/navigation/useBackNavigation';
import { useAppServices } from '../../app/providers/AppServicesProvider';
import { useProfile } from '../../app/providers/ProfileProvider';
import type {
  ActivityCardDraft,
  ActivityCardSnapshot,
  ActivityEntry,
  MyPageSnapshot,
} from '../../app/types';
import { fetchMyPage } from '../../features/mypage/model/service';
import { activityHistory, myPageSnapshot } from '../../shared/mocks/demo-data';
import { ActivityCardEditPage } from './ActivityCardEditPage';
import { ActivityCardPreviewPage } from './ActivityCardPreviewPage';
import { MyPage } from './MyPage';

const CARD_EDIT_OPTIONS: Record<
  keyof ActivityCardDraft,
  Array<string | null>
> = {
  generationLabel: ['12기', '13기'],
  platformLabel: ['Product Designer', 'Web'],
  projectTeamLabel: [null, 'Branding Team'],
  roleLabel: [null, 'Branding Team 부팀장'],
};

type MyPageFlowState = {
  snapshot: Accessor<MyPageSnapshot>;
  history: Accessor<ActivityEntry[]>;
  activityCardIndex: Accessor<number>;
  activityCardDraft: Accessor<ActivityCardDraft>;
  activityCards: Accessor<ActivityCardSnapshot[]>;
  activeActivityCard: Accessor<ActivityCardSnapshot>;
  canSaveActivityCard: Accessor<boolean>;
  setActivityCardIndex: (index: number) => void;
  cycleActivityCardField: (field: keyof ActivityCardDraft) => void;
};

const MyPageFlowContext = createContext<MyPageFlowState>();

function useMyPageFlow() {
  const flow = useContext(MyPageFlowContext);

  if (!flow) {
    throw new Error('useMyPageFlow must be used within MyPageRoutes');
  }

  return flow;
}

export function MyPageRoutes(props: RouteSectionProps) {
  const profile = useProfile();
  const { showFlash } = useAppServices();
  const [snapshot, setSnapshot] = createSignal<MyPageSnapshot>(myPageSnapshot);
  const [history, setHistory] = createSignal<ActivityEntry[]>(activityHistory);
  const [activityCardIndex, setActivityCardIndex] = createSignal(0);
  const [activityCardDraft, setActivityCardDraft] =
    createSignal<ActivityCardDraft>(myPageSnapshot.editableCard);

  const activityCards = createMemo<ActivityCardSnapshot[]>(() => {
    const draft = activityCardDraft();

    return snapshot().activityCards.map((card, index) => {
      const chips = card.chips.map((chip) => {
        if (chip === 'Platform' || chip === 'Product Design') {
          return draft.platformLabel;
        }
        if (chip === 'Project Team') {
          return draft.projectTeamLabel ?? 'Project Team';
        }
        if (chip === 'Role') {
          return draft.roleLabel ?? 'Role';
        }

        return chip;
      });

      if (index === 0) {
        return {
          ...card,
          generationLabel: draft.generationLabel,
          chips: [
            draft.platformLabel,
            draft.projectTeamLabel,
            draft.roleLabel,
          ].filter((value): value is string => Boolean(value)),
        };
      }

      return {
        ...card,
        generationLabel: draft.generationLabel,
        chips,
      };
    });
  });

  const activeActivityCard = createMemo<ActivityCardSnapshot>(
    () => activityCards()[activityCardIndex()] ?? activityCards()[0],
  );

  const canSaveActivityCard = createMemo(() =>
    Boolean(
      activityCardDraft().projectTeamLabel && activityCardDraft().roleLabel,
    ),
  );

  const cycleActivityCardField = (field: keyof ActivityCardDraft) => {
    const options = CARD_EDIT_OPTIONS[field];
    const current = activityCardDraft()[field];
    const nextIndex =
      (options.findIndex((option) => option === current) + 1) % options.length;

    setActivityCardDraft((draft) => ({
      ...draft,
      [field]: options[nextIndex],
    }));
  };

  onMount(() => {
    void fetchMyPage()
      .then((result) => {
        setSnapshot(result.snapshot);
        setHistory(result.history);
        setActivityCardDraft(result.snapshot.editableCard);
        profile.setNickname(result.snapshot.nickname);

        const platformLabel = result.snapshot.editableCard.platformLabel;
        const studyKey = result.snapshot.editableCard.generationLabel;

        profile.setPlatform(platformLabel);
        profile.setStudyKey(studyKey);
      })
      .catch(() => {
        showFlash('error', '마이페이지 정보를 불러오지 못했어요.');
      });
  });

  return (
    <MyPageFlowContext.Provider
      value={{
        snapshot,
        history,
        activityCardIndex,
        activityCardDraft,
        activityCards,
        activeActivityCard,
        canSaveActivityCard,
        setActivityCardIndex,
        cycleActivityCardField,
      }}
    >
      {props.children as JSX.Element}
    </MyPageFlowContext.Provider>
  );
}

export function MyPageHomeRoute() {
  const navigate = useNavigate();
  const flow = useMyPageFlow();
  const { showFlash } = useAppServices();

  return (
    <MyPage
      snapshot={flow.snapshot()}
      nickname={flow.snapshot().nickname}
      cards={flow.activityCards()}
      activeCardIndex={flow.activityCardIndex()}
      history={flow.history()}
      onOpenSettings={() => navigate(routes.more)}
      onOpenActivityCard={() => navigate(routes.mypageCard)}
      onSelectActivityCard={flow.setActivityCardIndex}
      onEditIntro={() =>
        showFlash('info', '소개 편집은 다음 단계에서 이어서 연결할게요.')
      }
    />
  );
}

export function ActivityCardPreviewRoute() {
  const navigate = useNavigate();
  const profile = useProfile();
  const flow = useMyPageFlow();
  const { showFlash } = useAppServices();
  const goBack = useBackNavigation(routes.mypage);

  return (
    <ActivityCardPreviewPage
      card={flow.activeActivityCard()}
      nickname={profile.displayName()}
      onBack={goBack}
      onDownload={() =>
        showFlash('info', '다운로드 기능은 다음 단계에서 이어서 연결할게요.')
      }
      onEdit={() => navigate(routes.mypageCardEdit)}
    />
  );
}

export function ActivityCardEditRoute() {
  const navigate = useNavigate();
  const flow = useMyPageFlow();
  const { showFlash } = useAppServices();
  const goBack = useBackNavigation(routes.mypageCard);

  const saveActivityCard = () => {
    if (!flow.canSaveActivityCard()) {
      return;
    }

    navigate(routes.mypageCard);
    showFlash('success', '저장 완료!');
  };

  return (
    <ActivityCardEditPage
      draft={flow.activityCardDraft()}
      canSave={flow.canSaveActivityCard()}
      onBack={goBack}
      onCycleField={flow.cycleActivityCardField}
      onSave={saveActivityCard}
    />
  );
}
