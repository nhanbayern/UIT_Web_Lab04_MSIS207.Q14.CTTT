import { createBrowserRouter } from "react-router-dom";
import {
  AppLayout,
  HomePage,
  AboutPage,
  UsersPage,
  UserProfile,
  SearchPage,
  LoginPage,
  Dashboard,
  ProtectedRoute,
  ErrorPage,
} from "./components/Section5_Router";
import { ChatRoom, Timer } from "./components/Section1_useEffect";
import {
  FocusInput,
  Stopwatch,
  MouseTracker,
} from "./components/Section2_useRef";
import { DataFetchingComparison } from "./components/Section3_DataFetching";
import { FormComparison } from "./components/Section4_Forms";
import {
  FetchDemo,
  LocalStorageDemo,
  ThemeDemo,
} from "./components/Section6_7_Demos";
import { DashboardLayout } from "./components/Dashboard/DashboardLayout";
import { DashboardOverview } from "./components/Dashboard/DashboardOverview";
import { BusinessReport } from "./components/Dashboard/BusinessReport";
import { RevenueReport } from "./components/Dashboard/RevenueReport";
import { TaxReport } from "./components/Dashboard/TaxReport";

/**
 * Router configuration using createBrowserRouter (Section 5.1)
 * This is the modern, recommended approach for React Router v6.4+
 */
export const router = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    errorElement: <ErrorPage />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: "about",
        element: <AboutPage />,
      },
      {
        path: "users",
        element: <UsersPage />,
        children: [
          {
            path: ":userId",
            element: <UserProfile />,
          },
        ],
      },
      {
        path: "search",
        element: <SearchPage />,
      },
      {
        path: "login",
        element: <LoginPage />,
      },
      // Protected Routes (Section 5.4)
      {
        element: <ProtectedRoute />,
        children: [
          {
            path: "dashboard-old",
            element: <Dashboard />,
          },
          {
            path: "dashboard",
            element: <DashboardLayout />,
            children: [
              {
                index: true,
                element: <DashboardOverview />,
              },
              {
                path: "business",
                element: <BusinessReport />,
              },
              {
                path: "revenue",
                element: <RevenueReport />,
              },
              {
                path: "tax",
                element: <TaxReport />,
              },
            ],
          },
        ],
      },
      // Demo Pages for Each Section
      {
        path: "demos",
        children: [
          {
            path: "useeffect",
            element: (
              <div className="page">
                <h2>Section 1: useEffect Hook</h2>
                <ChatRoom roomId="general" />
                <hr />
                <Timer />
              </div>
            ),
          },
          {
            path: "useref",
            element: (
              <div className="page">
                <h2>Section 2: useRef Hook</h2>
                <FocusInput />
                <hr />
                <Stopwatch />
                <hr />
                <MouseTracker />
              </div>
            ),
          },
          {
            path: "datafetching",
            element: <DataFetchingComparison />,
          },
          {
            path: "forms",
            element: <FormComparison />,
          },
          {
            path: "theme",
            element: <ThemeDemo />,
          },
          {
            path: "usefetch",
            element: <FetchDemo />,
          },
          {
            path: "localstorage",
            element: <LocalStorageDemo />,
          },
        ],
      },
    ],
  },
]);
