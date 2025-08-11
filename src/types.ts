export type FieldType = 'text'|'number'|'textarea'|'select'|'radio'|'checkbox'|'date';

export interface ValidationConfig {
  notEmpty?: boolean;
  minLength?: number | null;
  maxLength?: number | null;
  email?: boolean;
  passwordRule?: boolean;
}

export interface DerivedConfig {
  parents: string[]; // parent field ids
  formula: string; // expression referencing parent field ids as variables
}

export interface FormField {
  id: string;
  type: FieldType;
  label: string;
  required: boolean;
  defaultValue?: any;
  options?: string[]; // for select/radio/checkbox
  validation?: ValidationConfig;
  derived?: DerivedConfig | null;
}

export interface FormSchema {
  id: string;
  name: string;
  createdAt: string;
  fields: FormField[];
}