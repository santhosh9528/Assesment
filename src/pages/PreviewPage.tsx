import React, { useEffect, useMemo, useState } from 'react'
import { useParams } from 'react-router-dom'
import { useAppDispatch, useAppSelector } from '../reduxHooks'
import { formActions } from '../slices/formSlice'
import { Paper, Typography, Button, Stack } from '@mui/material'
import FormPreview from '../components/FormPreview'

export default function PreviewPage(){
  const { id } = useParams()
  const dispatch = useAppDispatch()
  const current = useAppSelector(s => s.forms.current)
  const saved = useAppSelector(s => s.forms.saved)

  useEffect(() => {
    if (id) {
      dispatch(formActions.loadFormById(id))
    }
  }, [id])

  return (
    <Paper sx={{ p:2 }}>
      <Stack direction="row" justifyContent="space-between" alignItems="center">
        <Typography variant="h6">Preview — {current.name}</Typography>
        <Button variant="outlined" onClick={()=>dispatch(formActions.resetCurrent())}>Load Blank Builder</Button>
      </Stack>

      <FormPreview form={current} />
    </Paper>
  )
}