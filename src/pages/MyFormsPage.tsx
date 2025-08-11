import React, { useState } from 'react'
import { Button, Paper, Stack, Typography } from '@mui/material'
import { loadAllForms, saveAllForms } from '../utils/localStorage'
import FieldEditor from '../components/FieldEditor'
import FieldList from '../components/FieldList'

export default function CreatePage() {
  const [fields, setFields] = useState<any[]>([])

  const addField = () => {
    setFields([
      ...fields,
      { id: crypto.randomUUID(), label: '', type: 'text', value: '' }
    ])
  }

  const onSave = () => {
    const name = prompt('Enter form name:') || 'Untitled Form'
    const externalUrl = prompt('Enter external link (leave blank for preview mode):') || ''

    const newForm = {
      id: crypto.randomUUID(),
      name,
      createdAt: new Date().toISOString(),
      externalUrl: externalUrl.trim() || undefined,
      fields
    }

    const allForms = loadAllForms()
    allForms.push(newForm)
    saveAllForms(allForms)
    alert('Form saved successfully!')
  }

  return (
    <Paper sx={{ p: 2 }}>
      <Stack direction="row" justifyContent="space-between" alignItems="center">
        <Typography variant="h6">Create Form</Typography>
        <Stack direction="row" spacing={2}>
          <Button variant="contained" color="primary" onClick={addField}>
            Add Field
          </Button>
          <Button variant="contained" color="success" onClick={onSave}>
            Save Form
          </Button>
        </Stack>
      </Stack>

      <FieldList fields={fields} setFields={setFields} />
      <FieldEditor fields={fields} setFields={setFields} />
    </Paper>
  )
}