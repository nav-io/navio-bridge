import { Route, Routes } from 'react-router-dom';
import { Layout } from './layout/Layout';
import { DepositPage } from './pages/Deposit';
import { WithdrawPage } from './pages/Withdraw';
import { AuditPage } from './pages/Audit';
import { EmptyState } from './components/Panel';
import { LegacyLiquidity } from './components/LegacyLiquidity';
import { SwapClosed } from './components/SwapClosed';
import { SwapCountdown } from './components/SwapCountdown';
import { useSwapPhase } from './hooks/useSwapPhase';

/**
 * Both routes fail closed: until a Navcoin height is known we cannot tell
 * whether the swap window has ended, so no form or deposit address is shown.
 */
function DepositRoute() {
  const { phase } = useSwapPhase();
  if (phase === null) return <EmptyState>Checking the swap window…</EmptyState>;
  if (phase === 'ended') return <SwapClosed />;
  return <DepositPage />;
}

/** Withdraw is only available while the swap window is open. */
function WithdrawRoute() {
  const { phase, started, ready } = useSwapPhase();
  if (phase === 'ended') {
    return (
      <div className="space-y-4">
        <SwapClosed />
        {/* Unstaking / removing LP only touches the user's own funds. */}
        <LegacyLiquidity swapClosed />
      </div>
    );
  }
  if (started) return <WithdrawPage />;
  return (
    <div className="space-y-4">
      <EmptyState>
        {ready
          ? 'Withdrawals open when the swap starts.'
          : 'Checking the swap window…'}
      </EmptyState>
      {ready && <SwapCountdown />}
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<DepositRoute />} />
        <Route path="/withdraw" element={<WithdrawRoute />} />
        <Route path="/audit" element={<AuditPage />} />
        <Route path="*" element={<DepositRoute />} />
      </Route>
    </Routes>
  );
}
