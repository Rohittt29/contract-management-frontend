export type FieldType = 'TEXT' | 'DATE' | 'CHECKBOX' | 'SIGNATURE';

export interface Field {
    id: string;
    label: string;
    type: FieldType;
    order: number;
}
