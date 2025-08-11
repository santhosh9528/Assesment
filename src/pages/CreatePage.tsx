import React, { useState } from "react";
import { formActions } from "../slices/formSlice";
import { v4 as uuidv4 } from "uuid";
import {
  Paper,
  Typography,
  TextField,
  Button,
  MenuItem,
  Switch,
  FormControlLabel,
  Stack,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from "@mui/material";
import { Grid } from "@mui/material";
import FieldList from "../components/FieldList";
import FieldEditor from "../components/FieldEditor";
import type { FormField } from "../types";
import { useAppDispatch, useAppSelector } from "../reduxHooks";

export default function CreatePage() {
  const dispatch = useAppDispatch();
  const current = useAppSelector((s) => s.forms.current);
  const [editorOpen, setEditorOpen] = useState(false);

  const openNewFieldEditor = () => {
    setEditorOpen(true);
  };

  const onSaveField = (f: FormField) => {
    if (!f.id) f.id = uuidv4();
    dispatch(formActions.addField(f));
    setEditorOpen(false);
  };

  const onSaveForm = async () => {
    const name = prompt("Enter form name", current.name || "My Form");
    if (!name) return alert("Form not saved: name required");
    dispatch(formActions.setFormName(name));
    dispatch(formActions.saveCurrentForm());
    alert("Form saved to localStorage");
  };

  return (
    <Grid container spacing={2}>
      <Grid size={12}>
        <Paper sx={{ p:2 }}>
          <Typography variant="h6">Form Builder</Typography>
          <Typography variant="body2" sx={{ mb:1 }}>{current.name}</Typography>

          <Stack direction="row" spacing={1} sx={{ my:2 }}>
            <Button variant="contained" onClick={openNewFieldEditor}>Add Field</Button>
            <Button variant="outlined" onClick={() => dispatch(formActions.resetCurrent())}>Reset</Button>
            <Button color="success" onClick={onSaveForm}>Save Form</Button>
          </Stack>

          <FieldList />
        </Paper>
      </Grid>

      <Grid size={12}>
        <>
        <Paper sx={{ p:2 }}>
          <Typography variant="h6">Live Preview</Typography>
          <Typography variant="body2" sx={{ mb:1 }}>This preview is lightweight — use /preview for full interactions</Typography>
          <iframe title="preview" src="/preview" style={{ width:'100%', height: 600, border: 'none' }} />
        </Paper>
        </>
      </Grid>

      <Dialog
        open={editorOpen}
        fullWidth
        maxWidth="md"
        onClose={() => setEditorOpen(false)}
      >
        <DialogTitle>Add Field</DialogTitle>
        <DialogContent>
          <FieldEditor
            onSave={onSaveField}
            onCancel={() => setEditorOpen(false)}
          />
        </DialogContent>
      </Dialog>
    </Grid>
  );
}
