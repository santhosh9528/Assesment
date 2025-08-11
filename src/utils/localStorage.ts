import type { FormSchema } from "../types";

const KEY = 'upliance_forms_v1';

export function saveAllForms(forms: FormSchema[]) {
  localStorage.setItem(KEY, JSON.stringify(forms));
}
export function loadAllForms(): FormSchema[] {
  const raw = localStorage.getItem(KEY);
  if (!raw) return [];
  try {
    return JSON.parse(raw) as FormSchema[];
  } catch {
    return [];
  }
}