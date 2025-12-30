import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { BrowserRouter } from 'react-router-dom'
import AppRouter from './routers/AppRouter'
import { Toaster } from 'react-hot-toast';
import { AuthProvider }  from './lib/provider/authProvider'
import {
  QueryClient,
  QueryClientProvider,
  useQuery,
} from '@tanstack/react-query'

const queryClient = new QueryClient()
createRoot(document.getElementById('root')).render(
  <StrictMode>
        <QueryClientProvider client={queryClient}>
          <BrowserRouter>
            <AppRouter/>
            <Toaster    position="top-right" reverseOrder={false} />
          </BrowserRouter>
       </QueryClientProvider>
    
  </StrictMode>,
)
