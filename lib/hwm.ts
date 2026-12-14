export interface HwmPeriod {
  period: number;
  navBeforeFee: number;
  highWaterMark: number;
  feeCharged: number;
  navAfterFee: number;
}

/**
 * Performance fee on High-Water Mark: fee is charged only on gains above the
 * highest previous post-fee NAV. Losses must be recovered before any new fee.
 */
export function computeHighWaterMarkFees(
  initialNav: number,
  grossReturns: readonly number[],
  performanceFeeRate: number,
): HwmPeriod[] {
  const rate = Math.min(Math.max(performanceFeeRate, 0), 1);
  const result: HwmPeriod[] = [];
  let nav = initialNav;
  let highWaterMark = initialNav;

  grossReturns.forEach((grossReturn, index) => {
    const navBeforeFee = nav * (1 + grossReturn);
    const gainAboveHwm = Math.max(navBeforeFee - highWaterMark, 0);
    const feeCharged = gainAboveHwm * rate;
    const navAfterFee = navBeforeFee - feeCharged;
    const nextHighWaterMark = Math.max(highWaterMark, navAfterFee);
    result.push({ period: index + 1, navBeforeFee, highWaterMark, feeCharged, navAfterFee });
    nav = navAfterFee;
    highWaterMark = nextHighWaterMark;
  });

  return result;
}

export interface SpinOffInputs {
  clientFunds: number;
  averageAcvUsd: number;
  bitInvestmentSharePct: number;
}

export interface SpinOffOutputs {
  arrUsd: number;
  bitInvestmentArrUsd: number;
  payMexArrUsd: number;
}

export function computeSpinOffArr(inputs: SpinOffInputs): SpinOffOutputs {
  const clientFunds = Math.max(Math.floor(inputs.clientFunds), 0);
  const acv = Math.max(inputs.averageAcvUsd, 0);
  const share = Math.min(Math.max(inputs.bitInvestmentSharePct, 0), 100) / 100;
  const arrUsd = clientFunds * acv;
  return {
    arrUsd,
    bitInvestmentArrUsd: arrUsd * share,
    payMexArrUsd: arrUsd * (1 - share),
  };
}
