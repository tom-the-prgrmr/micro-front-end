import { lazy, Suspense } from 'react';
import { ErrorBoundary } from 'react-error-boundary';
import './App.css';

const UserPage = lazy(() => import('userApp/UserPage'));
const TaskPage = lazy(() => import('taskApp/TaskPage'));

function App() {
  return (
    <ErrorBoundary fallback={<div>Error</div>}>
      <Suspense fallback={<div>Loading...</div>}>
        <h1>Shell Micro Frontend</h1>
        <UserPage />
        <TaskPage />
      </Suspense>
    </ErrorBoundary>
  );
}
export default App;
