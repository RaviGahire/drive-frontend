import Dashboard from "../features/dashboard/Dashboard";
import { ErrorBoundary } from "../shared";
export function App() {
  return (
    <>
    <ErrorBoundary>
<h1>Hello Drive</h1>
      <Dashboard/>
    </ErrorBoundary>
      
    </>
  );
}

