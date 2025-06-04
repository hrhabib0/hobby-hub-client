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
import AuthProvider from './context/AuthProvider.jsx';
import SignIn from './pages/SignIn.jsx';
import SignUp from './pages/SignUp.jsx';
import PrivateRoutes from './routes/PrivateRoutes.jsx';
import Error from './pages/Error.jsx';
import GroupDetails from './pages/GroupDetails.jsx';
import UpdateGroup from './pages/UpdateGroup.jsx';
import TermsCondition from './pages/TermsCondition.jsx';
import PrivacyPolicy from './pages/PrivacyPolicy.jsx';
const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    errorElement: <Error></Error>,
    children: [
      {
        index: true, Component: Home,
      },
      {
        path: 'all-groups',
        loader: ()=>fetch('https://hobby-hub-server-beige-tau.vercel.app/groups'),
        Component: AllGroups,
      },
      {
        path: 'group/:id',
        loader: ({params})=>fetch(`https://hobby-hub-server-beige-tau.vercel.app/groups/${params.id}`),
        element: <PrivateRoutes><GroupDetails></GroupDetails></PrivateRoutes>
      },
      {
        path: 'create-group',
        element: <PrivateRoutes><CreateGroup></CreateGroup></PrivateRoutes>
      },
      {
        path: 'my-group',
        loader: ()=>fetch('https://hobby-hub-server-beige-tau.vercel.app/groups'),
        element: <PrivateRoutes><MyGroup></MyGroup></PrivateRoutes>
      },
      {
        path: 'updateGroup/:id',
        loader: ({params})=>fetch(`https://hobby-hub-server-beige-tau.vercel.app/groups/${params.id}`),
        Component: UpdateGroup,
      },
      {
        path: 'sign-in',
        Component: SignIn,
      },
      {
        path: 'sign-up',
        Component: SignUp,
      },
      {
        path: 'terms&conditions',
        Component: TermsCondition,
      },
      {
        path: 'privacy-policy',
        Component: PrivacyPolicy,
      }
    ]
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
      <RouterProvider router={router}></RouterProvider>
    </AuthProvider>
  </StrictMode>,
)
