import { For, Show, createSignal } from 'solid-js';
import type { BirthdayPerson } from '../../app/types';
import { Button } from '../../shared/ui/button/Button';
import { IconButton } from '../../shared/ui/icon-button/IconButton';
import { icon16, icon26 } from '../../shared/ui/icon-styles.css';
import { IconArrowLeft, IconCake } from '../../shared/ui/icons';
import * as layout from '../../shared/ui/layout/PageLayout.css';
import { MascotHeroArt } from '../../shared/ui/illustrations';
import * as styles from './BirthdayPage.css';

type BirthdayPageProps = {
  birthdays: BirthdayPerson[];
  onBack: () => void;
  onSendMessage: (person: BirthdayPerson, message: string) => void;
};

export function BirthdayPage(props: BirthdayPageProps) {
  const [drafts, setDrafts] = createSignal<Record<string, string>>({});

  const updateDraft = (id: string, message: string) => {
    setDrafts((current) => ({
      ...current,
      [id]: message,
    }));
  };

  const submitMessage = (person: BirthdayPerson) => {
    const message = drafts()[person.id]?.trim();

    if (!message) {
      return;
    }

    props.onSendMessage(person, message);
    updateDraft(person.id, '');
  };

  return (
    <section class={styles.root}>
      <header class={layout.subPageHeader}>
        <IconButton type="button" tone="plain" size="md" onClick={props.onBack} aria-label="이전 화면으로 돌아가기">
          <IconArrowLeft class={icon26} />
        </IconButton>
      </header>

      <Show
        when={props.birthdays.length > 0}
        fallback={
          <div class={styles.emptyState}>
            <h1 class={styles.emptyTitle}>다가오는 생일이 없어요</h1>

            <div class={styles.emptyArt}>
              <MascotHeroArt />
            </div>

            <p class={styles.emptyCopy}>축하받을 사람이 언제 나타날까..</p>
          </div>
        }
      >
        <div class={styles.content}>
          <div>
            <h1 class={styles.headingTitle}>다가오는 생일이 있어요</h1>
            <p class={styles.headingCopy}>메시지를 남기면 생일 당일에 따뜻하게 전달할 수 있어요.</p>
          </div>

          <div class={styles.personList}>
            <For each={props.birthdays}>
              {(person) => (
                <article class={styles.card}>
                  <div class={styles.cardHead}>
                    <span class={styles.badge}>
                      <IconCake class={icon16} />
                      <span>{person.countdownLabel}</span>
                    </span>
                    <span class={styles.platform}>{person.platformLabel}</span>
                  </div>

                  <div class={styles.cardCopy}>
                    <strong class={styles.personName}>{person.name}</strong>
                    <span class={styles.date}>{person.dateLabel}</span>
                  </div>

                  <label class={styles.messageField}>
                    <span class={styles.fieldLabel}>축하 메시지</span>
                    <textarea
                      class={styles.textarea}
                      rows="4"
                      value={drafts()[person.id] ?? ''}
                      placeholder={person.messagePlaceholder}
                      onInput={(event) =>
                        updateDraft(person.id, event.currentTarget.value)
                      }
                    />
                  </label>

                  <Button type="button" tone="gradient" size="hero" onClick={() => submitMessage(person)}>
                    {person.name}님께 메시지 보내기
                  </Button>
                </article>
              )}
            </For>
          </div>
        </div>
      </Show>
    </section>
  );
}
