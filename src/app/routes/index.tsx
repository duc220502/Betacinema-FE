import LoginPage from "../../Features/auth/pages/LoginPage.tsx";
import RegisterPage from "../../Features/auth/pages/RegisterPage.tsx";
import VerifyAccountPage from "../../Features/auth/pages/VerifyAccountPage.tsx";
import VerifyLinkOtpPage from "../../Features/auth/pages/VerifyLinkOtpPage.tsx";
import HomePage from "../../Features/home/pages/HomePage.tsx"
import OAuthCallbackPage from "../../Features/auth/pages/OAuthCallbackPage.tsx"
import type { RouteObject } from "react-router-dom";
const publicRoutes: RouteObject[]  = [
  {
    path: "/",
    element: <HomePage/>
  },
  {
    path: "/me/login",
    element: <LoginPage/>
  },
  {
    path :"me/register",
    element : <RegisterPage/>
  },
  {
    path: "/me/verify",
    element: <VerifyAccountPage />,
  },
  {
    path :"/oauth-callback",
    element : <OAuthCallbackPage/>
  },
  {
    
    path :"/me/verify-link-otp",
    element :<VerifyLinkOtpPage />
  }
];


const privateRoutes = [];


export {publicRoutes , privateRoutes}