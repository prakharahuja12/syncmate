import { DemoStage } from './components/DemoStage';
import { S1CampusPass } from './screens/S1CampusPass';
import { S2HostelPools } from './screens/S2HostelPools';
import { S3PoolDetail } from './screens/S3PoolDetail';
import { S4Checkout } from './screens/S4Checkout';
import { S5Handoff } from './screens/S5Handoff';
import { S6Tracking } from './screens/S6Tracking';
import { S7Savings } from './screens/S7Savings';
import { S8OpsDashboard } from './screens/S8OpsDashboard';
import { AppProvider, useAppStore } from './state/appStore';

function ActiveScreen() {
  const { screen } = useAppStore();

  switch (screen) {
    case 'S1':
      return <S1CampusPass />;
    case 'S2':
      return <S2HostelPools />;
    case 'S3':
      return <S3PoolDetail />;
    case 'S4':
      return <S4Checkout />;
    case 'S5':
      return <S5Handoff />;
    case 'S6':
      return <S6Tracking />;
    case 'S7':
      return <S7Savings />;
    case 'S8':
      return <S8OpsDashboard />;
  }
}

export function App() {
  return (
    <AppProvider>
      <DemoStage>
        <ActiveScreen />
      </DemoStage>
    </AppProvider>
  );
}

export default App;
