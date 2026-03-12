import { Route , Routes } from 'react-router-dom';
import { MainLayout } from './layouts/MainLayout';
import  { publicRoutes } from './routes';

export const AppRouter = () => (
  <MainLayout>
    <Routes>
      {publicRoutes.map((route,index)=>{
        return <Route key={index} 
                      path={route.path} 
                      element={
                        route.element
                      }           
              />
      })}
    </Routes>
  </MainLayout>
);