import { AnimatePresence, motion } from 'framer-motion'
import { Box, Button, Paper, Stack, Typography } from '@mui/material'
import AutoFixHighRoundedIcon from '@mui/icons-material/AutoFixHighRounded'
import { TaskItem } from './TaskItem'
import type { Task } from '../types'

interface TaskListProps {
  tasks: Task[]
  onToggle: (id: string) => void
  onRemove: (id: string) => void
  onEdit: (id: string, text: string) => void
  onClearCompleted: () => void
}

export function TaskList({ tasks, onToggle, onRemove, onEdit, onClearCompleted }: TaskListProps) {
  const hasCompleted = tasks.some(task => task.done)

  return (
    <Paper
      elevation={0}
      sx={{
        p: { xs: 2, sm: 3 },
        borderRadius: 3,
        border: '1px solid rgba(255, 255, 255, 0.08)',
      }}
    >
      <Stack direction="row" sx={{ mb: 2, alignItems: 'center', justifyContent: 'space-between' }}>
        <Typography variant="h6">Mis tareas</Typography>
        <AnimatePresence>
          {hasCompleted && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
            >
              <Button size="small" color="secondary" onClick={onClearCompleted}>
                Limpiar completadas
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </Stack>

      {tasks.length === 0 ? (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }}>
          <Stack spacing={1} sx={{ py: 6, textAlign: 'center', alignItems: 'center' }}>
            <AutoFixHighRoundedIcon sx={{ fontSize: 44, color: 'primary.main', opacity: 0.8 }} />
            <Typography variant="subtitle1" color="text.primary">
              Todavía no hay tareas
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Agrega la primera tarea para empezar.
            </Typography>
          </Stack>
        </motion.div>
      ) : (
        <Box component="ul" sx={{ listStyle: 'none', m: 0, p: 0, display: 'grid', gap: 1.25 }}>
          <AnimatePresence initial={false} mode="popLayout">
            {tasks.map(task => (
              <TaskItem
                key={task.id}
                task={task}
                onToggle={onToggle}
                onRemove={onRemove}
                onEdit={onEdit}
              />
            ))}
          </AnimatePresence>
        </Box>
      )}
    </Paper>
  )
}
