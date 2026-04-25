import { createSignal, onCleanup } from 'solid-js';
import type { FlashTone } from '../../../app/types';
import type { CreateDanggnShakeResponseDto } from '../api/contracts';
import { requestDanggnFever, submitDanggnShakeBatch } from './service';

const SHAKE_BATCH_DEBOUNCE_MS = 3_000;
const FEVER_POLL_INTERVAL_MS = 1_000;
const FEVER_DURATION_MS = 3_000;
const FEVER_INITIAL_COUNTDOWN = 3;

export type DanggnShakeBatchContext = {
  isFever: boolean;
  shakeCount: number;
};

type UseDanggnShakeBatchOptions = {
  getRoundId: () => number | undefined;
  onBatchApplied: (
    result: CreateDanggnShakeResponseDto,
    context: DanggnShakeBatchContext,
  ) => Promise<void> | void;
  showFlash: (tone: FlashTone, text: string) => void;
};

function clearTimer(timer: number | undefined) {
  if (timer) {
    window.clearTimeout(timer);
  }
}

function clearIntervalTimer(timer: number | undefined) {
  if (timer) {
    window.clearInterval(timer);
  }
}

export function useDanggnShakeBatch(options: UseDanggnShakeBatchOptions) {
  const [isFeverActive, setIsFeverActive] = createSignal(false);
  const [feverCountdown, setFeverCountdown] = createSignal<number | null>(null);
  const [pendingShakeCount, setPendingShakeCount] = createSignal(0);
  const [isSubmitting, setIsSubmitting] = createSignal(false);

  let normalShakeCount = 0;
  let feverShakeCount = 0;
  let normalFlushTimer: number | undefined;
  let feverPollTimer: number | undefined;
  let feverEndTimer: number | undefined;
  let feverCountdownTimer: number | undefined;
  let feverPollInFlight = false;
  let feverStarting = false;

  const syncPendingShakeCount = () => {
    setPendingShakeCount(normalShakeCount + feverShakeCount);
  };

  const stopFeverPolling = () => {
    clearIntervalTimer(feverPollTimer);
    feverPollTimer = undefined;
  };

  const submitBatch = async (
    shakeCount: number,
    isFever: boolean,
  ): Promise<CreateDanggnShakeResponseDto | null> => {
    const roundId = options.getRoundId();

    if (!roundId || shakeCount <= 0) {
      return null;
    }

    setIsSubmitting(true);

    try {
      const result = await submitDanggnShakeBatch({
        roundId,
        shakeCount,
        isFever,
      });

      await options.onBatchApplied(result, {
        isFever,
        shakeCount,
      });

      return result;
    } catch {
      options.showFlash(
        'error',
        isFever
          ? '피버 점수 반영에 실패했어요.'
          : '당근 흔들기에 실패했어요.',
      );

      return null;
    } finally {
      setIsSubmitting(false);
    }
  };

  const flushNormalBatch = async () => {
    clearTimer(normalFlushTimer);
    normalFlushTimer = undefined;

    const shakeCount = normalShakeCount;

    if (shakeCount <= 0) {
      stopFeverPolling();
      return null;
    }

    normalShakeCount = 0;
    syncPendingShakeCount();
    stopFeverPolling();

    return submitBatch(shakeCount, false);
  };

  const flushFeverBatch = async () => {
    const shakeCount = feverShakeCount;

    if (shakeCount <= 0) {
      return null;
    }

    feverShakeCount = 0;
    syncPendingShakeCount();

    return submitBatch(shakeCount, true);
  };

  const finishFever = () => {
    clearTimer(feverEndTimer);
    clearIntervalTimer(feverCountdownTimer);
    feverEndTimer = undefined;
    feverCountdownTimer = undefined;

    setIsFeverActive(false);
    setFeverCountdown(null);

    void flushFeverBatch();
  };

  const startFever = () => {
    feverStarting = false;
    setIsFeverActive(true);
    setFeverCountdown(FEVER_INITIAL_COUNTDOWN);

    clearTimer(feverEndTimer);
    clearIntervalTimer(feverCountdownTimer);

    feverCountdownTimer = window.setInterval(() => {
      setFeverCountdown((current) =>
        current == null ? null : Math.max(current - 1, 0),
      );
    }, FEVER_POLL_INTERVAL_MS);

    feverEndTimer = window.setTimeout(finishFever, FEVER_DURATION_MS);
  };

  const checkFever = async () => {
    const roundId = options.getRoundId();

    if (
      !roundId ||
      feverPollInFlight ||
      feverStarting ||
      isFeverActive() ||
      normalShakeCount <= 0
    ) {
      return;
    }

    feverPollInFlight = true;

    try {
      const fever = await requestDanggnFever(roundId);

      if (!fever.isFeverAllowed || normalShakeCount <= 0) {
        return;
      }

      feverStarting = true;
      stopFeverPolling();
      const normalBatch = await flushNormalBatch();

      if (!normalBatch) {
        feverStarting = false;
        return;
      }

      startFever();
    } catch {
      // Fever polling is opportunistic. Cooldown or transient failures should
      // not interrupt the normal 3-second shake batch.
    } finally {
      feverPollInFlight = false;
    }
  };

  const ensureFeverPolling = () => {
    if (feverPollTimer || isFeverActive() || feverStarting) {
      return;
    }

    feverPollTimer = window.setInterval(() => {
      void checkFever();
    }, FEVER_POLL_INTERVAL_MS);
  };

  const scheduleNormalFlush = () => {
    clearTimer(normalFlushTimer);

    normalFlushTimer = window.setTimeout(() => {
      void flushNormalBatch();
    }, SHAKE_BATCH_DEBOUNCE_MS);

    ensureFeverPolling();
  };

  const registerShake = () => {
    if (!options.getRoundId()) {
      options.showFlash('error', '당근 회차 정보를 불러오는 중이에요.');
      return;
    }

    if (isFeverActive() || feverStarting) {
      feverShakeCount += 1;
      syncPendingShakeCount();
      return;
    }

    normalShakeCount += 1;
    syncPendingShakeCount();
    scheduleNormalFlush();
  };

  onCleanup(() => {
    clearTimer(normalFlushTimer);
    clearTimer(feverEndTimer);
    clearIntervalTimer(feverPollTimer);
    clearIntervalTimer(feverCountdownTimer);
  });

  return {
    registerShake,
    isFeverActive,
    feverCountdown,
    pendingShakeCount,
    isSubmitting,
  };
}
