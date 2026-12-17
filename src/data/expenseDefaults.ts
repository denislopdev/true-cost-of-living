import type { ExpenseCategory, ExpenseCategoryId, ExpenseItem } from '../types'

function item(
  id: string,
  label: string,
  amount = 0,
  period: ExpenseItem['period'] = 'monthly',
): ExpenseItem {
  return {
    id,
    label,
    amount,
    period,
    enabled: true,
    includedElsewhere: false,
  }
}

export const CATEGORY_META: {
  id: ExpenseCategoryId
  label: string
  itemDefs: { id: string; label: string }[]
}[] = [
  {
    id: 'housing',
    label: 'Housing',
    itemDefs: [
      { id: 'rent_mortgage', label: 'Rent / mortgage' },
      { id: 'home_insurance', label: 'Home / renters insurance' },
      { id: 'hoa', label: 'HOA / condo fees' },
      { id: 'parking_home', label: 'Parking' },
      { id: 'housing_other', label: 'Other housing' },
    ],
  },
  {
    id: 'food',
    label: 'Food',
    itemDefs: [
      { id: 'groceries', label: 'Groceries' },
      { id: 'restaurants', label: 'Restaurants' },
      { id: 'coffee', label: 'Coffee / cafés' },
      { id: 'delivery', label: 'Food delivery' },
      { id: 'food_other', label: 'Other food' },
    ],
  },
  {
    id: 'transportation',
    label: 'Transportation',
    itemDefs: [
      { id: 'car_payment', label: 'Car payment / lease' },
      { id: 'fuel', label: 'Fuel / EV charging' },
      { id: 'transit', label: 'Public transit' },
      { id: 'auto_insurance', label: 'Auto insurance' },
      { id: 'rideshare', label: 'Rideshare / taxis' },
      { id: 'transport_other', label: 'Other transport' },
    ],
  },
  {
    id: 'utilities',
    label: 'Utilities',
    itemDefs: [
      { id: 'electricity', label: 'Electricity' },
      { id: 'gas', label: 'Gas / heating' },
      { id: 'water', label: 'Water / sewer' },
      { id: 'internet', label: 'Internet' },
      { id: 'phone', label: 'Phone' },
      { id: 'utilities_other', label: 'Other utilities' },
    ],
  },
  {
    id: 'family',
    label: 'Family',
    itemDefs: [
      { id: 'childcare', label: 'Childcare' },
      { id: 'school', label: 'School / tuition' },
      { id: 'activities', label: 'Kids activities' },
      { id: 'pets', label: 'Pets' },
      { id: 'family_other', label: 'Other family' },
    ],
  },
  {
    id: 'personal',
    label: 'Personal',
    itemDefs: [
      { id: 'healthcare', label: 'Healthcare / dental' },
      { id: 'life_insurance', label: 'Insurance (life / disability)' },
      { id: 'clothing', label: 'Clothing' },
      { id: 'subscriptions', label: 'Subscriptions' },
      { id: 'gym', label: 'Gym / wellness' },
      { id: 'personal_other', label: 'Other personal' },
    ],
  },
  {
    id: 'entertainment',
    label: 'Entertainment',
    itemDefs: [
      { id: 'streaming', label: 'Streaming' },
      { id: 'hobbies', label: 'Hobbies' },
      { id: 'events', label: 'Events / nightlife' },
      { id: 'entertainment_other', label: 'Other entertainment' },
    ],
  },
  {
    id: 'travel',
    label: 'Travel',
    itemDefs: [
      { id: 'flights', label: 'Flights' },
      { id: 'hotels', label: 'Hotels / lodging' },
      { id: 'local_travel', label: 'Local getaways' },
      { id: 'travel_other', label: 'Other travel' },
    ],
  },
  {
    id: 'other',
    label: 'Other',
    itemDefs: [
      { id: 'misc', label: 'Miscellaneous' },
      { id: 'debt', label: 'Debt payments' },
      { id: 'other_other', label: 'Other' },
    ],
  },
]

export function createDefaultCategories(): ExpenseCategory[] {
  return CATEGORY_META.map((meta) => ({
    id: meta.id,
    label: meta.label,
    enabled: true,
    items: meta.itemDefs.map((d) => item(d.id, d.label)),
  }))
}

/** Deep-clone categories so presets don't share references. */
export function cloneCategories(categories: ExpenseCategory[]): ExpenseCategory[] {
  return categories.map((c) => ({
    ...c,
    items: c.items.map((i) => ({ ...i })),
  }))
}
