export const RESOURCE_TYPES = [
    'Equipment',
    'Room',
    'Digital Resource'
] as const;

export type ResourceType = (typeof RESOURCE_TYPES)[number];