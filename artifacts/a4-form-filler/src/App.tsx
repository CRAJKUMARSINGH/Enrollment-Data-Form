import { Route, Switch, Router as WouterRouter } from 'wouter';
import DocumentGenerator from '@/pages/DocumentGenerator';

function Router() {
  return (
    <Switch>
      <Route path="/" component={DocumentGenerator} />
      <Route path="/:rest*" component={DocumentGenerator} />
    </Switch>
  );
}

function App() {
  return (
    <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
      <Router />
    </WouterRouter>
  );
}

export default App;
