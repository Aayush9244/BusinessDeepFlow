import type { Company, Match } from '../types';

const TONE_LABEL = {
  professional: 'Professional',
  warm: 'Warm',
  concise: 'Concise',
} as const;

export type Tone = keyof typeof TONE_LABEL;

export function generateIntroduction(
  buyer: Company,
  need: string,
  match: Match,
  tone: Tone = 'professional'
): string {
  const { company: supplier, offer, score, explanation } = match;

  const passedConstraints = explanation.constraints.filter((c) => c.passed);
  const constraintLine =
    passedConstraints.length > 0
      ? ` They meet your requirements on ${passedConstraints.map((c) => c.label.toLowerCase()).join(', ')}.`
      : '';

  if (tone === 'concise') {
    return `Hi ${supplier.name} team, we're ${buyer.name} and we need ${need.toLowerCase()}. Your ${offer?.title ?? 'offering'} looks like a strong fit (match score ${score}). Are you open to a conversation?`;
  }

  if (tone === 'warm') {
    return `Hello ${supplier.name} team! I'm reaching out from ${buyer.name} (${buyer.city}). We came across your ${offer?.title ?? 'offering'} and it seems like a great fit for what we need — ${need.toLowerCase()}.${constraintLine} We'd love to set up a quick call and explore how we could work together.`;
  }

  return `Dear ${supplier.name} team, I represent ${buyer.name}, a ${buyer.industry.toLowerCase()} company based in ${buyer.city}, ${buyer.state}. We are currently sourcing ${need.toLowerCase()} and believe your ${offer?.title ?? 'offering'} aligns well with our requirements.${constraintLine} Based on our assessment, this is a ${score}% compatibility match. I would welcome the opportunity to discuss pricing, timelines and next steps at your convenience.`;
}
