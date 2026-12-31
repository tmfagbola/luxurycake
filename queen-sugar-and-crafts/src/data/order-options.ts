export const OCCASIONS = [
  { id: "wedding", label: "Wedding" },
  { id: "birthday", label: "Birthday" },
  { id: "anniversary", label: "Anniversary" },
  { id: "baby-shower", label: "Baby shower" },
  { id: "graduation", label: "Graduation" },
  { id: "corporate", label: "Corporate event" },
  { id: "craft", label: "Handmade craft order" },
  { id: "other", label: "Other celebration" },
] as const;

export const SIZES = [
  { id: "6-round", label: '6" Round', servings: "Serves 8-10", tiers: 1 },
  { id: "8-round", label: '8" Round', servings: "Serves 14-18", tiers: 1 },
  { id: "2-tier", label: "2-Tier", servings: "Serves 30-40", tiers: 2 },
  { id: "3-tier", label: "3-Tier", servings: "Serves 60-80", tiers: 3 },
] as const;

export const SPONGES = [
  { id: "vanilla", label: "Vanilla bean" },
  { id: "chocolate", label: "Rich chocolate" },
  { id: "red-velvet", label: "Red velvet" },
  { id: "lemon", label: "Lemon" },
  { id: "carrot", label: "Spiced carrot" },
  { id: "fruit", label: "Rich fruit" },
] as const;

export const FILLINGS = [
  { id: "vanilla-buttercream", label: "Vanilla buttercream" },
  { id: "chocolate-ganache", label: "Chocolate ganache" },
  { id: "raspberry-jam", label: "Raspberry jam" },
  { id: "salted-caramel", label: "Salted caramel" },
  { id: "lemon-curd", label: "Lemon curd" },
  { id: "cream-cheese", label: "Cream cheese frosting" },
] as const;

export const FINISHES = [
  { id: "buttercream", label: "Buttercream" },
  { id: "fondant", label: "Fondant" },
] as const;

export const FULFILMENTS = [
  { id: "pickup", label: "Pickup" },
  { id: "delivery", label: "Delivery" },
] as const;

export const CONTACT_METHODS = [
  { id: "email", label: "Email" },
  { id: "phone", label: "Phone call" },
  { id: "whatsapp", label: "WhatsApp" },
] as const;

/** Edit these lists to change what customers can pick. Keep each `id` unique and lowercase. */
export const BUDGETS = [
  { id: "under-50", label: "Under £50" },
  { id: "50-100", label: "£50 to £100" },
  { id: "100-200", label: "£100 to £200" },
  { id: "200-400", label: "£200 to £400" },
  { id: "400-plus", label: "£400 or more" },
  { id: "flexible", label: "Not sure yet, please advise" },
] as const;

export const ALLERGIES = [
  { id: "nuts", label: "Tree nuts" },
  { id: "peanuts", label: "Peanuts" },
  { id: "gluten", label: "Gluten / wheat" },
  { id: "dairy", label: "Dairy / milk" },
  { id: "eggs", label: "Eggs" },
  { id: "soy", label: "Soy" },
  { id: "sesame", label: "Sesame" },
  { id: "alcohol-free", label: "No alcohol (alcohol-free)" },
] as const;

export const CONTACT_TOPICS = [
  { id: "quote", label: "Quote for a custom cake" },
  { id: "question", label: "General question" },
  { id: "existing-order", label: "Change or check an existing order" },
  { id: "events", label: "Events or large orders" },
  { id: "feedback", label: "Feedback" },
] as const;

type Ids<T extends readonly { id: string }[]> = T[number]["id"];
export type OccasionId = Ids<typeof OCCASIONS>;
export type SizeId = Ids<typeof SIZES>;
export type SpongeId = Ids<typeof SPONGES>;
export type FillingId = Ids<typeof FILLINGS>;
export type FinishId = Ids<typeof FINISHES>;
export type FulfilmentId = Ids<typeof FULFILMENTS>;
export type ContactMethodId = Ids<typeof CONTACT_METHODS>;
export type BudgetId = Ids<typeof BUDGETS>;
export type AllergyId = Ids<typeof ALLERGIES>;
export type ContactTopicId = Ids<typeof CONTACT_TOPICS>;

const idsOf = <T extends readonly { id: string }[]>(list: T) =>
  list.map((o) => o.id) as unknown as [Ids<T>, ...Ids<T>[]];

export const OCCASION_IDS = idsOf(OCCASIONS);
export const SIZE_IDS = idsOf(SIZES);
export const SPONGE_IDS = idsOf(SPONGES);
export const FILLING_IDS = idsOf(FILLINGS);
export const FINISH_IDS = idsOf(FINISHES);
export const FULFILMENT_IDS = idsOf(FULFILMENTS);
export const CONTACT_METHOD_IDS = idsOf(CONTACT_METHODS);
export const BUDGET_IDS = idsOf(BUDGETS);
export const ALLERGY_IDS = idsOf(ALLERGIES);
export const CONTACT_TOPIC_IDS = idsOf(CONTACT_TOPICS);

export function labelOf<T extends readonly { id: string; label: string }[]>(
  list: T,
  id: string | undefined,
): string {
  return list.find((o) => o.id === id)?.label ?? "";
}
