import {
  Refine,
  GitHubBanner,
  WelcomePage,
  Authenticated,
} from "@refinedev/core";
import { DevtoolsPanel, DevtoolsProvider } from "@refinedev/devtools";
import { RefineKbar, RefineKbarProvider } from "@refinedev/kbar";
import Dashboard from './pages/dashboard.tsx'

import { BrowserRouter, Route, Routes, Outlet } from "react-router";
import routerProvider, {
  NavigateToResource,
  CatchAllNavigate,
  UnsavedChangesNotifier,
  DocumentTitleHandler,
} from "@refinedev/react-router";

import { BookOpen, Home } from "lucide-react";
import { dataProvider } from "./providers/data";
import { Login } from "./pages/login";
import { Register } from "./pages/register";
import { ForgotPassword } from "./pages/forgot-password";
import { ErrorComponent } from "./components/refine-ui/layout/error-component";
import { Layout } from "./components/refine-ui/layout/layout";
import { Header } from "./components/refine-ui/layout/header";
import { useNotificationProvider } from "./components/refine-ui/notification/use-notification-provider";
import { Toaster } from "./components/refine-ui/notification/toaster";
import { ThemeProvider } from "./components/refine-ui/theme/theme-provider";
import "./App.css";
import SubjectsList from "./subjects/SubjectsList.tsx";
import SubjectsCreate from "./subjects/SubjectsCreate.tsx";


function App() {
  return (
    <BrowserRouter>
      
      <RefineKbarProvider>
        <ThemeProvider>
          <DevtoolsProvider>
            <Refine
              dataProvider={dataProvider}
              notificationProvider={useNotificationProvider()}
              routerProvider={routerProvider}
              options={{
                syncWithLocation: true,
                warnWhenUnsavedChanges: true,
                projectId: "bobAMl-aeUXc8-yyjjIU",
              }}
              resources = {[
                    {
                      name : 'dashboard',
                       list : '/', 
                       meta : {label: 'Home', icon: <Home />}
                    },
                    {
                      name : 'subjects',
                      list : '/subjects',
                      meta : {label : 'Subjects', icon : <BookOpen/>}
                    }
              ]}
            >
              <Routes>

                <Route element={
                  <Layout>
                    <Outlet />
                  </Layout>
                }>
                    {/* route group 1 to display the dashboard*/}
                    <Route index path="/" element={<Dashboard />}/>

                    {/* route group 2 to display the subject*/}
                    <Route path="subjects">
                      <Route index element={<SubjectsList/>} />
                      <Route element={<SubjectsCreate/>} />
                    </Route>

                </Route>
              </Routes>

              <Toaster />
              <RefineKbar />
              <UnsavedChangesNotifier />
              <DocumentTitleHandler />
            </Refine>
            <DevtoolsPanel />
          </DevtoolsProvider>
        </ThemeProvider>
      </RefineKbarProvider>
    </BrowserRouter>
  );
}

export default App;
