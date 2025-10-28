import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { ThemeProvider, createTheme } from '@mui/material/styles'
import MainLayout from './layouts/mainLayout'
// import Dashboard from './pages/Dashboard/Dashboard'
// import Products from './pages/Products/Products'
// import Settings from './pages/Settings/Settings'

const theme = createTheme({
  palette: {
    primary: {
      main: '#1976d2',
    },
  },
})

function App() {
  return (
    <ThemeProvider theme={theme}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<MainLayout />}>
            {/* <Route index element={<Dashboard />} />
            <Route path="products" element={<Products />} />
            <Route path="settings" element={<Settings />} /> */}
          </Route>
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  )
}

export default App