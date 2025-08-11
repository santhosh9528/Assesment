import React, { useEffect, useState } from 'react'
import type { FormSchema, FormField } from '../types'
import { Box, TextField, MenuItem, Typography, Button, FormControlLabel, Checkbox, RadioGroup, FormControl, FormLabel, Radio } from '@mui/material'
import { evaluate } from 'mathjs'

interface Props { form: FormSchema }

export default function FormPreview({ form }: Props){
  const [values, setValues] = useState<Record<string, any>>({})
  const [errors, setErrors] = useState<Record<string, string>>({})

  useEffect(() => {
    // initialize defaults
    const init: Record<string, any> = {}
    form.fields.forEach(f => init[f.id] = f.defaultValue ?? '')
    setValues(init)
  }, [form.id])

  useEffect(() => {
    // compute derived fields
    form.fields.forEach(f => {
      if (f.derived) {
        const scope: Record<string, any> = {}
        f.derived.parents.forEach(p => scope[p] = values[p])
        try {
          // evaluate formula with mathjs using scope
          const val = evaluate(f.derived.formula, scope)
          setValues(prev => ({ ...prev, [f.id]: val }))
        } catch (err) {
          // ignore or set error indicator
        }
      }
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [values, form.fields])

  const validateField = (f: FormField, v: any): string | null => {
    const val = v ?? ''
    const cfg = f.validation
    if (f.required && (val === '' || val === null || (Array.isArray(val) && val.length===0))) return 'Required'
    if (cfg) {
      if (cfg.notEmpty && (String(val).trim() === '')) return 'Cannot be empty'
      if (cfg.minLength && String(val).length < cfg.minLength) return `Minimum length ${cfg.minLength}`
      if (cfg.maxLength && String(val).length > cfg.maxLength) return `Max length ${cfg.maxLength}`
      if (cfg.email) {
        const re = /^\S+@\S+\.\S+$/
        if (!re.test(String(val))) return 'Invalid email'
      }
      if (cfg.passwordRule) {
        const re = /^(?=.*\d).{8,}$/
        if (!re.test(String(val))) return 'Password must be >=8 and contain a number'
      }
    }
    return null
  }

  const onChange = (id: string, value: any) => {
    setValues(prev => ({ ...prev, [id]: value }))
    const f = form.fields.find(ff => ff.id === id)
    if (f) {
      const err = validateField(f, value)
      setErrors(prev => ({ ...prev, [id]: err || '' }))
    }
  }

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const newErrors: Record<string, string> = {}
    form.fields.forEach(f => {
      const err = validateField(f, values[f.id])
      if (err) newErrors[f.id] = err
    })
    setErrors(newErrors)
    if (Object.keys(newErrors).length === 0) {
      alert('Form valid — no backend so not submitting. Values:\n' + JSON.stringify(values, null, 2))
    } else {
      alert('Fix validation errors')
    }
  }

  return (
    <Box component="form" onSubmit={onSubmit} sx={{ mt:2 }}>
      {form.fields.map(f => (
        <Box key={f.id} sx={{ mb:2 }}>
          {['text','number','textarea','date'].includes(f.type) && (
            <TextField
              fullWidth
              label={f.label}
              type={f.type === 'number' ? 'number' : f.type === 'date' ? 'date' : 'text'}
              multiline={f.type === 'textarea'}
              value={values[f.id] ?? ''}
              onChange={(e)=>onChange(f.id, e.target.value)}
              InputLabelProps={f.type === 'date' ? { shrink: true } : undefined}
              error={!!errors[f.id]}
              helperText={errors[f.id]}
            />
          )}

          {f.type === 'select' && (
            <TextField select fullWidth label={f.label} value={values[f.id] ?? ''} onChange={(e)=>onChange(f.id, e.target.value)}>
              {(f.options||[]).map(opt => <MenuItem key={opt} value={opt}>{opt}</MenuItem>)}
            </TextField>
          )}

          {f.type === 'radio' && (
            <FormControl>
              <FormLabel>{f.label}</FormLabel>
              <RadioGroup value={values[f.id] ?? ''} onChange={(e)=>onChange(f.id, e.target.value)}>
                {(f.options||[]).map(opt => <FormControlLabel key={opt} value={opt} control={<Radio />} label={opt} />)}
              </RadioGroup>
            </FormControl>
          )}

          {f.type === 'checkbox' && (
            <FormControlLabel
              control={<Checkbox checked={!!values[f.id]} onChange={(e)=>onChange(f.id, e.target.checked)} />}
              label={f.label}
            />
          )}

          {f.derived && (
            <Typography variant="caption" display="block">Derived value: {String(values[f.id] ?? '')}</Typography>
          )}
        </Box>
      ))}

      <Button variant="contained" type="submit">Submit</Button>
    </Box>
  )
}