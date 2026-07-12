import { AppLayout } from './components/layout/AppLayout';
import { BuilderSection } from './components/layout/BuilderSection';
import { ReviewSection } from './components/layout/ReviewSection';

function App() {
  return (
    <AppLayout>
      <BuilderSection />
      <ReviewSection />
    </AppLayout>
  );
}

export default App;
