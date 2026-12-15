import { ongoingSupport, services } from "@/lib/portfolio-data";

export const contactFieldLimits = {
  name: 100,
  email: 254,
  organization: 150,
  message: 3_000,
} as const;

export const contactRequestLimitBytes = 8 * 1024;
export const contactRateLimit = {
  maxRequests: 4,
  windowMs: 60_000,
} as const;

const generalInquiryTopic = {
  value: "general",
  label: "General inquiry",
} as const;

export const contactTopics = [
  generalInquiryTopic,
  ...services.map(({ id, title }) => ({
    value: id,
    label: title,
  })),
  {
    value: ongoingSupport.id,
    label: ongoingSupport.title,
  },
] as const;

export type ContactTopic = (typeof contactTopics)[number]["value"];

export const contactTopicSelectionEvent = "portfolio:contact-topic";

export function getContactTopicLabel(topic: ContactTopic): string {
  return (
    contactTopics.find((option) => option.value === topic)?.label ??
    generalInquiryTopic.label
  );
}

export function isContactTopic(value: unknown): value is ContactTopic {
  return (
    typeof value === "string" &&
    contactTopics.some((option) => option.value === value)
  );
}
