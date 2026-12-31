import React from 'react';
import { BrowserRouter as Router, Outlet, Route, Routes } from 'react-router-dom';
import { ContentProvider } from './context/ContentContext';
import { ThemeProvider } from './context/ThemeContext';
import { SessionProvider } from './context/SessionContext';
import ThemePicker from './Components/ThemePicker';
import MainPage from './Pages/MainPage';
import ChooseSpace from './Pages/ChooseSpace';
import AutoSpaceSettings from './Pages/AutoSpaceSettings';
import ManualSpaceSettings from './Pages/ManualSpaceSettings';
import AutoSpacePage from './Pages/AutoSpacePage';
import ManualSpacePage from './Pages/ManualSpacePage';

// The space pages have the theme button in their header instead
const CardPages = () => (
  <>
    <Outlet />
    <ThemePicker />
  </>
);

function App() {
  return (
    <ContentProvider>
      <ThemeProvider>
        <SessionProvider>
          <Router>
            <Routes>
              <Route element={<CardPages />}>
                <Route path="/" element={<MainPage />} />
                <Route path="/choose-space" element={<ChooseSpace />} />
                <Route path="/auto-space-settings" element={<AutoSpaceSettings />} />
                <Route path="/manual-space-settings" element={<ManualSpaceSettings />} />
              </Route>
              <Route path="/auto-space-page" element={<AutoSpacePage />} />
              <Route path="/manual-space-page" element={<ManualSpacePage />} />
            </Routes>
          </Router>
        </SessionProvider>
      </ThemeProvider>
    </ContentProvider>
  );
}

export default App;
