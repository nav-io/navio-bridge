import { LegacyLiquidity } from './LegacyLiquidity';
import { SwapCountdown } from './SwapCountdown';
import { Panel } from './Panel';

/** Shown in place of the deposit / withdraw forms once the swap window ends. */
export function SwapClosed() {
  return (
    <div className="space-y-4">
      <SwapCountdown />
      <Panel tone="warn" className="text-center">
        <h1 className="text-lg font-semibold text-white">The swap is closed</h1>
        <p className="mt-3 text-sm text-white/70">
          Do not send NAV to any bridge deposit address, including ones you saved earlier.
        </p>
        <p className="mt-2 text-sm text-white/70">
          Do not burn wNAV. Burns made after the close are not paid out in NAVIO.
        </p>
      </Panel>
      {/* Own-funds LP exit; renders nothing for wallets without a position. */}
      <LegacyLiquidity swapClosed />
    </div>
  );
}
