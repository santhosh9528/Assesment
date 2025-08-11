import { createSlice, type PayloadAction } from '@reduxjs/toolkit'

import { v4 as uuidv4 } from 'uuid'
import { loadAllForms, saveAllForms } from '../utils/localStorage'
import type { FormField, FormSchema } from '../types';

interface State {
  current: FormSchema;
  saved: FormSchema[];
}

const emptyForm: FormSchema = {
  id: uuidv4(),
  name: 'Untitled',
  createdAt: new Date().toISOString(),
  fields: []
}

const initialState: State = {
  current: emptyForm,
  saved: loadAllForms()
}

const slice = createSlice({
  name: 'forms',
  initialState,
  reducers: {
    resetCurrent(state) {
      state.current = { ...emptyForm, id: uuidv4(), createdAt: new Date().toISOString() }
    },
    setFormName(state, action: PayloadAction<string>) {
      state.current.name = action.payload
    },
    addField(state, action: PayloadAction<FormField>) {
      state.current.fields.push(action.payload)
    },
    updateField(state, action: PayloadAction<FormField>) {
      const idx = state.current.fields.findIndex(f => f.id === action.payload.id)
      if (idx >= 0) state.current.fields[idx] = action.payload
    },
    removeField(state, action: PayloadAction<string>) {
      state.current.fields = state.current.fields.filter(f => f.id !== action.payload)
    },
    reorderFields(state, action: PayloadAction<FormField[]>) {
      state.current.fields = action.payload
    },
    saveCurrentForm(state) {
      const newForm: FormSchema = {
        ...state.current,
        id: state.current.id || uuidv4(),
        createdAt: new Date().toISOString()
      }
      state.saved = [newForm, ...state.saved.filter(f => f.id !== newForm.id)]
      saveAllForms(state.saved)
    },
    loadFormById(state, action: PayloadAction<string | null>) {
      if (!action.payload) return
      const f = state.saved.find(s => s.id === action.payload)
      if (f) state.current = JSON.parse(JSON.stringify(f))
    },
    deleteSavedForm(state, action: PayloadAction<string>) {
      state.saved = state.saved.filter(s => s.id !== action.payload)
      saveAllForms(state.saved)
    },
    setSaved(state, action: PayloadAction<FormSchema[]>) {
      state.saved = action.payload
      saveAllForms(state.saved)
    }
  }
})

export const formActions = slice.actions
export default slice.reducer