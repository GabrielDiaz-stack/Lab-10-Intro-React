import { createTheme } from '@mui/material/styles'

export const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: { main: '#a78bfa' },
    secondary: { main: '#22d3ee' },
    success: { main: '#34d399' },
    background: { default: '#0b1020', paper: '#151b30' },
    text: { primary: '#f8fafc', secondary: '#9aa8c0' },
  },
  shape: { borderRadius: 16 },
  typography: {
    fontFamily: 'Inter, Segoe UI, Roboto, system-ui, sans-serif',
    h3: { fontWeight: 800, letterSpacing: '-0.035em' },
    h6: { fontWeight: 700 },
    button: { fontWeight: 700, textTransform: 'none', letterSpacing: '0.01em' },
  },
  components: {
    MuiPaper: {
      styleOverrides: {
        root: { backgroundImage: 'none' },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: { boxShadow: 'none' },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          backgroundColor: 'rgba(255, 255, 255, 0.04)',
          transition: 'background-color 0.2s ease, box-shadow 0.2s ease',
          '&:hover': { backgroundColor: 'rgba(255, 255, 255, 0.07)' },
        },
      },
    },
  },
})
