import { useState, type KeyboardEvent } from 'react'
import { Box, ButtonBase, Checkbox, IconButton, TextField, Tooltip, Typography } from '@mui/material'
import CheckRoundedIcon from '@mui/icons-material/CheckRounded'
import CloseRoundedIcon from '@mui/icons-material/CloseRounded'
import DeleteOutlineRoundedIcon from '@mui/icons-material/DeleteOutlineRounded'
import EditOutlinedIcon from '@mui/icons-material/EditOutlined'
import { motion } from 'framer-motion'
import type { Task } from '../types'

interface TaskItemProps {
  task: Task
  onToggle: (id: string) => void
  onRemove: (id: string) => void
  onEdit: (id: string, text: string) => void
}

export function TaskItem({ task, onToggle, onRemove, onEdit }: TaskItemProps) {
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState(task.text)

  function startEditing() {
    setDraft(task.text)
    setEditing(true)
  }

  function save() {
    if (!draft.trim()) return
    onEdit(task.id, draft)
    setEditing(false)
  }

  function cancel() {
    setDraft(task.text)
    setEditing(false)
  }

  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === 'Enter') {
      event.preventDefault()
      save()
    }
    if (event.key === 'Escape') {
      event.preventDefault()
      cancel()
    }
  }

  return (
    <motion.li
      layout
      initial={{ opacity: 0, y: -14, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, x: 36, scale: 0.95 }}
      transition={{ duration: 0.24, ease: 'easeOut' }}
      style={{ listStyle: 'none' }}
    >
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          gap: 1,
          px: 1.25,
          py: 1,
          borderRadius: 3,
          border: '1px solid',
          borderColor: task.done ? 'rgba(52, 211, 153, 0.25)' : 'rgba(255, 255, 255, 0.08)',
          bgcolor: task.done ? 'rgba(52, 211, 153, 0.06)' : 'rgba(255, 255, 255, 0.03)',
          transition: 'border-color 0.2s ease, background-color 0.2s ease, transform 0.2s ease',
          '&:hover': {
            transform: 'translateY(-2px)',
            borderColor: 'rgba(167, 139, 250, 0.45)',
          },
        }}
      >
        <Checkbox
          checked={task.done}
          onChange={() => onToggle(task.id)}
          slotProps={{ input: { 'aria-label': `Marcar "${task.text}" como completada` } }}
          sx={{ color: 'primary.main', '&.Mui-checked': { color: 'success.main' } }}
        />

        {editing ? (
          <TextField
            autoFocus
            fullWidth
            size="small"
            value={draft}
            onChange={event => setDraft(event.target.value)}
            onKeyDown={handleKeyDown}
            slotProps={{ htmlInput: { 'aria-label': 'Editar texto de la tarea', maxLength: 120 } }}
          />
        ) : (
          <ButtonBase
            onClick={() => onToggle(task.id)}
            sx={{ flex: 1, justifyContent: 'flex-start', textAlign: 'left', px: 0.5, py: 0.75, borderRadius: 2 }}
          >
            <Typography
              sx={{
                color: task.done ? 'text.secondary' : 'text.primary',
                textDecoration: task.done ? 'line-through' : 'none',
                transition: 'color 0.2s ease',
                overflowWrap: 'anywhere',
              }}
            >
              {task.text}
            </Typography>
          </ButtonBase>
        )}

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.25, ml: 'auto' }}>
          {editing ? (
            <>
              <Tooltip title="Guardar cambios">
                <IconButton size="small" onClick={save} disabled={!draft.trim()} aria-label="Guardar cambios" sx={{ color: 'success.main' }}>
                  <CheckRoundedIcon fontSize="small" />
                </IconButton>
              </Tooltip>
              <Tooltip title="Cancelar">
                <IconButton size="small" onClick={cancel} aria-label="Cancelar edición">
                  <CloseRoundedIcon fontSize="small" />
                </IconButton>
              </Tooltip>
            </>
          ) : (
            <>
              <Tooltip title="Editar tarea">
                <IconButton size="small" onClick={startEditing} aria-label={`Editar "${task.text}"`}>
                  <EditOutlinedIcon fontSize="small" />
                </IconButton>
              </Tooltip>
              <Tooltip title="Eliminar tarea">
                <IconButton
                  size="small"
                  onClick={() => onRemove(task.id)}
                  aria-label={`Eliminar "${task.text}"`}
                  sx={{ color: 'error.main', '&:hover': { bgcolor: 'rgba(239, 68, 68, 0.12)' } }}
                >
                  <DeleteOutlineRoundedIcon fontSize="small" />
                </IconButton>
              </Tooltip>
            </>
          )}
        </Box>
      </Box>
    </motion.li>
  )
}
