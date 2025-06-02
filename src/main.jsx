import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
// react router
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router";
import Root from './layouts/Root.jsx';
import Home from './pages/Home.jsx';
import CreateGroup from './pages/CreateGroup.jsx';
import MyGroup from './pages/MyGroup.jsx';
import AllGroups from './pages/AllGroups.jsx';
const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      {
        index: true, Component: Home,
      },
      {
        path: 'all-groups',
        Component: AllGroups,
      },
      {
        path: 'create-group',
        Component: CreateGroup,
      },
      {
        path: 'my-group',
        Component: MyGroup,
      }
    ]
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router}></RouterProvider>
  </StrictMode>,
)
