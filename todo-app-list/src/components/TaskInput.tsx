import { useState, type FormEvent } from 'react'
import { Button, Paper, Stack, TextField, Typography } from '@mui/material'
import AddTaskRoundedIcon from '@mui/icons-material/AddTaskRounded'

interface TaskInputProps {
  onAdd: (text: string) => void
}

export function TaskInput({ onAdd }: TaskInputProps) {
  const [value, setValue] = useState('')

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const trimmed = value.trim()
    if (!trimmed) return

    onAdd(trimmed)
    setValue('')
  }

  return (
    <Paper
      component="form"
      onSubmit={handleSubmit}
      elevation={0}
      sx={{
        p: { xs: 2, sm: 2.5 },
        borderRadius: 3,
        border: '1px solid rgba(167, 139, 250, 0.22)',
        background: 'linear-gradient(135deg, rgba(167, 139, 250, 0.10), rgba(34, 211, 238, 0.04))',
      }}
    >
      <Typography variant="subtitle2" color="text.secondary" sx={{ mb: 1.5 }}>
        ¿Qué necesitas hacer?
      </Typography>
      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5}>
        <TextField
          label="Nueva tarea"
          placeholder="Ej: Estudiar React"
          value={value}
          onChange={event => setValue(event.target.value)}
          autoComplete="off"
          fullWidth
          slotProps={{ htmlInput: { 'aria-label': 'Nueva tarea', maxLength: 120 } }}
        />
        <Button
          type="submit"
          variant="contained"
          size="large"
          disabled={!value.trim()}
          startIcon={<AddTaskRoundedIcon />}
          sx={{ px: { sm: 3 }, whiteSpace: 'nowrap' }}
        >
          Agregar tarea
        </Button>
      </Stack>
    </Paper>
  )
}
