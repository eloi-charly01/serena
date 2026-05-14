import {
    AnalyticsEventRecord,
    getAnalyticsEventsSince,
    saveAnalyticsEvent,
} from "@/services/db";

export type AnalyticsFeature = "app" | "meditation" | "journal" | "discover";
export type AnalyticsPeriod = "week" | "month";

type TrackEventInput = {
  eventName: string;
  feature: AnalyticsFeature;
  entityId?: string;
  value?: number;
  payload?: Record<string, unknown>;
};

type MetricPoint = {
  label: string;
  value: number;
};

type PiePoint = {
  label: string;
  value: number;
  color: string;
};

export type AnalyticsDashboard = {
  summary: {
    minutesSpent: number;
    meditationCount: number;
    journalCount: number;
  };
  lineData: MetricPoint[];
  comparisonData: MetricPoint[];
  pieData: PiePoint[];
};

const FEATURE_COLORS: Record<AnalyticsFeature, string> = {
  app: "#7bb8c8",
  meditation: "#2b7060",
  journal: "#e6a157",
  discover: "#c77966",
};

const FEATURE_LABELS: Record<AnalyticsFeature, string> = {
  app: "Application",
  meditation: "Meditation",
  journal: "Journal",
  discover: "Discover",
};

let activeSessionStartedAt: number | null = null;

const startOfDay = (value: Date) => {
  const nextDate = new Date(value);
  nextDate.setHours(0, 0, 0, 0);
  return nextDate;
};

const addDays = (value: Date, amount: number) => {
  const nextDate = new Date(value);
  nextDate.setDate(nextDate.getDate() + amount);
  return nextDate;
};

const getPeriodDays = (period: AnalyticsPeriod) => (period === "week" ? 7 : 30);

const getBucketLabel = (date: Date, period: AnalyticsPeriod) => {
  if (period === "week") {
    return new Intl.DateTimeFormat("fr-FR", { weekday: "short" }).format(date);
  }

  return new Intl.DateTimeFormat("fr-FR", {
    day: "2-digit",
    month: "2-digit",
  }).format(date);
};

const buildBuckets = (period: AnalyticsPeriod) => {
  const days = getPeriodDays(period);
  const today = startOfDay(new Date());
  const startDate = addDays(today, -(days - 1));

  return Array.from({ length: days }, (_, index) => {
    const date = addDays(startDate, index);
    return {
      key: date.toISOString().slice(0, 10),
      label: getBucketLabel(date, period),
      value: 0,
    };
  });
};

const isInRange = (date: Date, startDate: Date, endDate: Date) => {
  return date >= startDate && date < endDate;
};

const isUsageEvent = (event: AnalyticsEventRecord) => {
  return (
    event.eventName === "app_session_started" ||
    event.eventName === "meditation_started" ||
    event.eventName === "journal_created"
  );
};

export const trackEvent = async ({
  eventName,
  feature,
  entityId,
  value,
  payload,
}: TrackEventInput) => {
  await saveAnalyticsEvent({
    eventName,
    feature,
    entityId: entityId ?? null,
    value: value ?? null,
    payloadJson: payload ? JSON.stringify(payload) : null,
  });
};

export const startAppSession = async () => {
  activeSessionStartedAt = Date.now();
  await trackEvent({
    eventName: "app_session_started",
    feature: "app",
  });
};

export const endAppSession = async () => {
  if (!activeSessionStartedAt) {
    return;
  }

  const durationSeconds = Math.max(
    1,
    Math.round((Date.now() - activeSessionStartedAt) / 1000),
  );

  activeSessionStartedAt = null;

  await trackEvent({
    eventName: "app_time_spent",
    feature: "app",
    value: durationSeconds,
  });
  await trackEvent({
    eventName: "app_session_ended",
    feature: "app",
  });
};

export const getAnalyticsDashboard = async (
  period: AnalyticsPeriod,
): Promise<AnalyticsDashboard> => {
  const days = getPeriodDays(period);
  const today = startOfDay(new Date());
  const currentStart = addDays(today, -(days - 1));
  const currentEnd = addDays(today, 1);
  const previousStart = addDays(currentStart, -days);
  const events = await getAnalyticsEventsSince(previousStart.toISOString());

  const currentEvents = events.filter((event) =>
    isInRange(new Date(event.eventAt), currentStart, currentEnd),
  );
  const previousEvents = events.filter((event) =>
    isInRange(new Date(event.eventAt), previousStart, currentStart),
  );

  const lineBuckets = buildBuckets(period);
  const bucketMap = new Map(lineBuckets.map((bucket) => [bucket.key, bucket]));

  for (const event of currentEvents) {
    if (event.eventName !== "app_time_spent") {
      continue;
    }

    const bucketKey = event.eventAt.slice(0, 10);
    const bucket = bucketMap.get(bucketKey);

    if (bucket) {
      bucket.value += (event.value ?? 0) / 60;
    }
  }

  if (activeSessionStartedAt) {
    const activeDate = new Date(activeSessionStartedAt);
    const bucketKey = activeDate.toISOString().slice(0, 10);
    const bucket = bucketMap.get(bucketKey);

    if (bucket) {
      bucket.value +=
        Math.round((Date.now() - activeSessionStartedAt) / 1000) / 60;
    }
  }

  const minutesSpent = currentEvents
    .filter((event) => event.eventName === "app_time_spent")
    .reduce((total, event) => total + (event.value ?? 0), 0);

  const liveSessionSeconds = activeSessionStartedAt
    ? Math.round((Date.now() - activeSessionStartedAt) / 1000)
    : 0;

  const meditationCount = currentEvents.filter(
    (event) => event.eventName === "meditation_started",
  ).length;
  const journalCount = currentEvents.filter(
    (event) => event.eventName === "journal_created",
  ).length;

  const currentUsage = currentEvents.filter(isUsageEvent).length;
  const previousUsage = previousEvents.filter(isUsageEvent).length;

  const featureCounts = currentEvents.reduce<Record<AnalyticsFeature, number>>(
    (accumulator, event) => {
      if (isUsageEvent(event)) {
        accumulator[event.feature as AnalyticsFeature] += 1;
      }
      return accumulator;
    },
    {
      app: 0,
      meditation: 0,
      journal: 0,
      discover: 0,
    },
  );

  const pieData = (Object.keys(featureCounts) as AnalyticsFeature[])
    .filter((feature) => featureCounts[feature] > 0)
    .map((feature) => ({
      label: FEATURE_LABELS[feature],
      value: featureCounts[feature],
      color: FEATURE_COLORS[feature],
    }));

  return {
    summary: {
      minutesSpent: Number(
        ((minutesSpent + liveSessionSeconds) / 60).toFixed(1),
      ),
      meditationCount,
      journalCount,
    },
    lineData: lineBuckets.map((bucket) => ({
      label: bucket.label,
      value: Number(bucket.value.toFixed(1)),
    })),
    comparisonData: [
      { label: "Periode actuelle", value: currentUsage },
      { label: "Periode precedente", value: previousUsage },
    ],
    pieData,
  };
};
