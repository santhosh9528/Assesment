import { useAppDispatch, useAppSelector } from "../reduxHooks";
import { formActions } from "../slices/formSlice";
import { List, ListItem, IconButton, ListItemText, Paper } from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import {
  DragDropContext,
  Droppable,
  Draggable,
  type DropResult,
} from "react-beautiful-dnd";

export default function FieldList() {
  const dispatch = useAppDispatch();
  const fields = useAppSelector((s) => s.forms.current.fields);

  const onDelete = (id: string) => {
    if (!confirm("Delete field?")) return;
    dispatch(formActions.removeField(id));
  };

  const onDragEnd = (result: DropResult) => {
    if (!result.destination) return;
    const copy = Array.from(fields);
    const [removed] = copy.splice(result.source.index, 1);
    copy.splice(result.destination.index, 0, removed);
    dispatch(formActions.reorderFields(copy));
  };

  return (
    <Paper sx={{ mt: 2 }}>
      <DragDropContext onDragEnd={onDragEnd}>
        <Droppable droppableId="fields">
          {(provided) => (
            <List ref={provided.innerRef} {...provided.droppableProps}>
              {fields.map((f, idx) => (
                <Draggable key={f.id} draggableId={f.id} index={idx}>
                  {(p) => (
                    <ListItem
                      ref={p.innerRef}
                      {...p.draggableProps}
                      secondaryAction={
                        <IconButton edge="end" onClick={() => onDelete(f.id)}>
                          <DeleteIcon />
                        </IconButton>
                      }
                    >
                      <div
                        {...p.dragHandleProps}
                        style={{ marginRight: 8, cursor: "grab" }}
                      >
                        ≡
                      </div>
                      <ListItemText
                        primary={`${f.label || "(no label)"} — ${f.type}`}
                        secondary={
                          f.derived ? `Derived: ${f.derived.formula}` : ""
                        }
                      />
                    </ListItem>
                  )}
                </Draggable>
              ))}
              {provided.placeholder}
            </List>
          )}
        </Droppable>
      </DragDropContext>
    </Paper>
  );
}
