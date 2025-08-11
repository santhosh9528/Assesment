import React, { useState } from 'react'
import type { FormField, FieldType, ValidationConfig } from '../types'
import { TextField, MenuItem, Stack, Switch, FormControlLabel, Button, Box, Typography } from '@mui/material'
import { v4 as uuidv4 } from 'uuid'

const defaultValidation: ValidationConfig = {}

export default function FieldEditor({ onSave, onCancel, existing }: { onSave: (f: FormField)=>void, onCancel: ()=>void, existing?: FormField }){
  const [type, setType] = useState<FieldType>(existing?.type || 'text')
  const [label, setLabel] = useState(existing?.label || '')
  const [required, setRequired] = useState(!!existing?.required)
  const [defaultValue, setDefaultValue] = useState<any>(existing?.defaultValue ?? '')
  const [options, setOptions] = useState<string>((existing?.options || []).join(','))
  const [validation, setValidation] = useState<ValidationConfig>(existing?.validation || defaultValidation)
  const [isDerived, setIsDerived] = useState(!!existing?.derived)
  const [parents, setParents] = useState<string>((existing?.derived?.parents || []).join(','))
  const [formula, setFormula] = useState<string>(existing?.derived?.formula || '')

  const handleSave = () => {
    const fld: FormField = {
      id: existing?.id || uuidv4(),
      type,
      label,
      required,
      defaultValue,
      options: options ? options.split(',').map(s=>s.trim()) : undefined,
      validation,
      derived: isDerived ? { parents: parents.split(',').map(s=>s.trim()).filter(Boolean), formula } : null
    }
    onSave(fld)
  }

  return (
    <Stack spacing={2} sx={{ mt:1 }}>
      <TextField select label="Type" value={type} onChange={(e)=>setType(e.target.value as FieldType)}>
        {['text','number','textarea','select','radio','checkbox','date'].map(t => <MenuItem key={t} value={t}>{t}</MenuItem>)}
      </TextField>

      <TextField label="Label" value={label} onChange={(e)=>setLabel(e.target.value)} />
      <FormControlLabel control={<Switch checked={required} onChange={(e)=>setRequired(e.target.checked)} />} label="Required" />

      <TextField label="Default value" value={defaultValue} onChange={(e)=>setDefaultValue(e.target.value)} />

      {(type === 'select' || type === 'radio' || type==='checkbox') && (
        <TextField label="Options (comma separated)" value={options} onChange={(e)=>setOptions(e.target.value)} />
      )}

      <Box>
        <Typography variant="subtitle2">Validations</Typography>
        <FormControlLabel control={<Switch checked={!!validation.notEmpty} onChange={(e)=>setValidation({...validation, notEmpty: e.target.checked})} />} label="Not empty" />
        <TextField type="number" label="Min length" value={validation.minLength ?? ''} onChange={e=>setValidation({...validation, minLength: e.target.value ? Number(e.target.value) : null})} sx={{ mt:1 }} />
        <TextField type="number" label="Max length" value={validation.maxLength ?? ''} onChange={e=>setValidation({...validation, maxLength: e.target.value ? Number(e.target.value) : null})} sx={{ mt:1 }} />
        <FormControlLabel control={<Switch checked={!!validation.email} onChange={(e)=>setValidation({...validation, email:e.target.checked})} />} label="Email format" />
        <FormControlLabel control={<Switch checked={!!validation.passwordRule} onChange={(e)=>setValidation({...validation, passwordRule:e.target.checked})} />} label="Password rule (min 8 + number)" />
      </Box>

      <Box>
        <FormControlLabel control={<Switch checked={isDerived} onChange={(e)=>setIsDerived(e.target.checked)} />} label="Derived field" />
        {isDerived && (
          <>
            <TextField label="Parent field IDs (comma separated)" value={parents} onChange={(e)=>setParents(e.target.value)} />
            <TextField label='Formula (use parent ids as variables, e.g. dob -> compute age: " (new Date().getFullYear()) - (new Date(dob).getFullYear()) ")' value={formula} onChange={e=>setFormula(e.target.value)} multiline />
            <Typography variant="caption">Tip: use parent field values by variable names (exact parent IDs).</Typography>
          </>
        )}
      </Box>

      <Stack direction="row" spacing={1}>
        <Button variant="contained" onClick={handleSave}>Save Field</Button>
        <Button onClick={onCancel}>Cancel</Button>
      </Stack>
    </Stack>
  )
}