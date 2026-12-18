import type { ReactNode } from 'react'
import {
  AppBar,
  Box,
  Chip,
  Container,
  CssBaseline,
  GlobalStyles,
  Paper,
  Stack,
  Toolbar,
  Typography,
} from '@mui/material'
import { ThemeProvider } from '@mui/material/styles'
import { motion } from 'framer-motion'
import CheckCircleOutlineRoundedIcon from '@mui/icons-material/CheckCircleOutlineRounded'
import ListAltRoundedIcon from '@mui/icons-material/ListAltRounded'
import ScheduleRoundedIcon from '@mui/icons-material/ScheduleRounded'
import { TaskInput } from './components/TaskInput'
import { TaskList } from './components/TaskList'
import { useTasks } from './hooks/useTasks'
import { theme } from './theme'

interface StatCardProps {
  icon: ReactNode
  label: string
  value: number
  color: string
}

function StatCard({ icon, label, value, color }: StatCardProps) {
  return (
    <Paper
      elevation={0}
      sx={{
        flex: 1,
        minWidth: 0,
        p: { xs: 1.5, sm: 2 },
        borderRadius: 3,
        border: '1px solid rgba(255, 255, 255, 0.08)',
        display: 'flex',
        alignItems: 'center',
        gap: 1.25,
      }}
    >
      <Box sx={{ color, display: 'flex' }}>{icon}</Box>
      <Box sx={{ minWidth: 0 }}>
        <Box
          component={motion.div}
          key={value}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
        >
          <Typography variant="h5" sx={{ fontWeight: 800, lineHeight: 1.1 }}>
            {value}
          </Typography>
        </Box>
        <Typography variant="caption" color="text.secondary" noWrap>
          {label}
        </Typography>
      </Box>
    </Paper>
  )
}

function App() {
  const { tasks, addTask, toggleTask, removeTask, updateTaskText, clearCompleted } = useTasks()
  const completed = tasks.filter(task => task.done).length
  const pending = tasks.length - completed

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <GlobalStyles
        styles={{
          body: {
            minHeight: '100vh',
            background: 'radial-gradient(circle at 12% 0%, #2b1b55 0%, #0b1020 42%, #071426 100%)',
            backgroundAttachment: 'fixed',
          },
        }}
      />

      <AppBar
        position="static"
        color="transparent"
        elevation={0}
        sx={{
          backdropFilter: 'blur(14px)',
          borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
        }}
      >
        <Toolbar sx={{ justifyContent: 'space-between', gap: 2 }}>
          <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center' }}>
            <Box sx={{ color: 'primary.main', display: 'flex' }}>
              <ListAltRoundedIcon fontSize="large" />
            </Box>
            <Box>
              <Typography variant="h6" component="h1" sx={{ lineHeight: 1.2 }}>
                Todo List
              </Typography>
              <Typography variant="caption" color="text.secondary">
                React + TypeScript + MUI
              </Typography>
            </Box>
          </Stack>
          <Chip label="Guardado automático" size="small" color="success" variant="outlined" />
        </Toolbar>
      </AppBar>

      <Container maxWidth="md" sx={{ py: { xs: 4, sm: 6 } }}>
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
        >
          <Typography variant="h3" component="h2" gutterBottom>
            Organiza tu día
          </Typography>
          <Typography color="text.secondary" sx={{ mb: 4, maxWidth: 520 }}>
            Crea, edita y completa tus tareas. Todo se guarda automáticamente en este navegador.
          </Typography>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.08 }}
        >
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} sx={{ mb: 3 }}>
            <StatCard icon={<ScheduleRoundedIcon />} label="Pendientes" value={pending} color="#a78bfa" />
            <StatCard icon={<CheckCircleOutlineRoundedIcon />} label="Completadas" value={completed} color="#34d399" />
            <StatCard icon={<ListAltRoundedIcon />} label="Total" value={tasks.length} color="#22d3ee" />
          </Stack>
        </motion.div>

        <Stack spacing={2.5}>
          <TaskInput onAdd={addTask} />
          <TaskList
            tasks={tasks}
            onToggle={toggleTask}
            onRemove={removeTask}
            onEdit={updateTaskText}
            onClearCompleted={clearCompleted}
          />
        </Stack>
      </Container>
    </ThemeProvider>
  )
}

export default App
