import { Box, MantineProvider } from '@mantine/core'
import '@mantine/core/styles.css';
import Sidebar from './Components/Sidebar';
import Dashboard from './Components/Dashboard';
import {BrowserRouter as Router,Routes,Route,Navigate} from 'react-router-dom'

function App() {

  return (
    <MantineProvider>
      <Router>
         <Routes>
        <Route element={<SidebarLayout />}>
          <Route path="/" element={<Navigate to="/dashboard" />} />
          <Route path="/dashboard" element={<Dashboard />} />
        </Route>
      </Routes>
      </Router>
      <Box className='flex'>
        <Sidebar />
        <Dashboard />
      </Box>


    </MantineProvider>

  )
}

export default App
