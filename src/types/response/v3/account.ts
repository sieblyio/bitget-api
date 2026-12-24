export type FinancialRecordTypeResponseV3 =
  | 'TRANSFER_IN'
  | 'TRANSFER_OUT'
  | 'CONVERSION_UPON_DELISTING'
  | 'ORDER_DEALT_FROZEN_OUT'
  | 'ORDER_DEALT_IN'
  | 'ORDER_PLF_FEE_OUT'
  | 'EXCHANGE_SOURCE_TOKEN_USER_OUT'
  | 'EXCHANGE_TARGET_TOKEN_USER_IN'
  | 'OPEN_LONG'
  | 'OPEN_SHORT'
  | 'BUY_DEAL'
  | 'SELL_DEAL'
  | 'CLOSE_LONG'
  | 'CLOSE_SHORT'
  | 'FORCE_CLOSE_LONG'
  | 'FORCE_CLOSE_SHORT'
  | 'BURST_CLOSE_LONG'
  | 'BURST_CLOSE_SHORT'
  | 'OFFSET_REDUCE_CLOSE_LONG'
  | 'OFFSET_REDUCE_CLOSE_SHORT'
  | 'FORCE_BUY_SSM'
  | 'FORCE_SELL_SSM'
  | 'BURST_BUY_SSM'
  | 'BURST_SELL_SSM'
  | 'RISK_LIQ_USER_IN'
  | 'INTEREST_SETTLEMENT_OUT'
  | 'CONTRACT_MAIN_SETTLE_FEE_USER_IN'
  | 'CONTRACT_MAIN_SETTLE_FEE_USER_OUT'
  | 'RISK_LIQ_USER_OUT'
  | 'BORROW'
  | 'RESERVE_TRANSFER_IN'
  | 'RESERVE_TRANSFER_OUT'
  | 'REPAYMENT'
  | 'INTEREST_REPAYMENT'
  | 'LIQ_FUND_OUT'
  | 'LIQ_CONVERT_USER_OUT'
  | 'LIQ_CONVERT_SYS_IN'
  | 'LIQ_CONVERT_SYS_OUT'
  | 'LIQ_CONVERT_USER_IN'
  | 'LIQ_TRANSFER_IN'
  | 'LIQ_TRANSFER_OUT'
  | 'LIQ_FUND_IN'
  | 'LIQ_FEE'
  | 'LIQ_REPAYMENT'
  | 'DELIST_MARGIN_TOKEN_SOURCE_USER_OUT'
  | 'DELIST_MARGIN_TOKEN_SOURCE_SYS_IN'
  | 'DELIST_MARGIN_TOKEN_TARGET_SYS_OUT'
  | 'DELIST_MARGIN_TOKEN_TARGET_USER_IN'
  | 'CONFISCATE_TOKEN_USER_OUT'
  | 'CONFISCATE_TOKEN_SYS_IN'
  | 'DELIST_SMALL_BALANCE_USER_OUT'
  | 'DELIST_SMALL_BALANCE_SYS_IN'
  | 'DELIST_SMALL_LIABILITY_SYS_OUT'
  | 'DELIST_SMALL_LIABILITY_USER_IN'
  | 'SMALL_ASSET_SOURCE_TOKEN_USER_OUT'
  | 'SMALL_ASSET_SOURCE_TOKEN_SYS_IN'
  | 'SMALL_ASSET_TARGET_TOKEN_SYS_OUT'
  | 'SMALL_ASSET_TARGET_TOKEN_USER_IN'
  | 'SMALL_ASSET_FEE_SYS_IN'
  | 'TRACE_SHARE_BENEFIT_USER_OUT'
  | 'TRACE_SHARE_BENEFIT_SYSTEM_IN'
  | 'TRACE_SHARE_BENEFIT_SYSTEM_OUT'
  | 'TRACE_SHARE_BENEFIT_USER_IN'
  | 'MARGIN_OPEN_LONG'
  | 'MARGIN_OPEN_SHORT'
  | 'MARIN_BUY_DEAL'
  | 'MARIN_SELL_DEAL'
  | 'MARGIN_BACK'
  | 'INCREASE_MARGIN'
  | 'REDUCE_MARGIN'
  | 'MARGIN_SETTLE_FEE_USER_IN'
  | 'MARGIN_SETTLE_FEE_USER_OUT'
  | 'MARGIN_LEVER_ORDER_REFROZEN'
  | 'MARGIN_LEVER_ORDER_FROZEN'
  | 'MARGIN_LEVER_POS_IN'
  | 'MARGIN_OFFSET_IN_SSM_LONG'
  | 'MARGIN_OFFSET_IN_SSM_SHORT'
  | 'FIXED_OFFSET_IN_SSM_LONG'
  | 'FIXED_OFFSET_IN_SSM_SHORT'
  | 'FIXED_CLOSE_LONG'
  | 'FIXED_CLOSE_SHORT'
  | 'FIXED_FORCE_CLOSE_LONG'
  | 'FIXED_FORCE_CLOSE_SHORT'
  | 'FIXED_BURST_CLOSE_LONG'
  | 'FIXED_BURST_CLOSE_SHORT'
  | 'FIXED_ADL_CLOSE_LONG'
  | 'FIXED_ADL_CLOSE_SHORT'
  | 'FIXED_RISK_LIQ_USER_IN'
  | 'FIXED_RISK_LIQ_USER_OUT'
  | 'FIXED_FORCE_BUY_SSM'
  | 'FIXED_FORCE_SELL_SSM'
  | 'FIXED_BURST_BUY_SSM'
  | 'FIXED_BURST_SELL_SSM'
  | 'ON_CHAIN_TRANSFER_REFUND'
  | 'ON_CHAIN_TRANSFER_OUT'
  | 'MT5_TRANSFER_IN'
  | 'MT5_REFUND_IN'
  | 'MT5_TRANSFER_OUT'
  | 'TRACE_LOCK_USER_OUT'
  | 'TRACE_LOCK_USER_IN'
  | 'TRACE_TRANSFER_USER_OUT'
  | 'TRACE_TRANSFER_USER_IN'
  | 'TRACE_TRANSFER_REFUND_IN'
  | 'FINANCIAL_TRANSFER_OUT'
  | 'FINANCIAL_TRANSFER_IN'
  | 'CONVERT_TRANSFER_IN'
  | 'CONVERT_TRANSFER_OUT'
  | 'BGPAY_TRANSFER_OUT'
  | 'BGPAY_REFUND_IN'
  | 'RWA_FIXED_SETTLE_FEE_USER_IN'
  | 'RWA_FIXED_SETTLE_FEE_USER_OUT'
  | 'RWA_CONTRACT_MAIN_SETTLE_FEE_SYSTEM_IN'
  | 'RWA_CONTRACT_MAIN_SETTLE_FEE_SYSTEM_OUT'
  | 'RWA_CONTRACT_MAIN_SETTLE_FEE_SYSTEM_KEEP_IN'
  | 'RWA_CONTRACT_MAIN_SETTLE_FEE_SYSTEM_KEEP_OUT'
  | 'RWA_CONTRACT_MAIN_SETTLE_FEE_USER_IN'
  | 'RWA_CONTRACT_MAIN_SETTLE_FEE_USER_OUT'
  | 'RWA_CONTRACT_REBASE_USER_OPEN_LONG'
  | 'RWA_CONTRACT_REBASE_USER_OPEN_SHORT'
  | 'RWA_CONTRACT_REBASE_USER_CLOSE_LONG'
  | 'RWA_CONTRACT_REBASE_USER_CLOSE_SHORT'
  | 'RWA_CONTRACT_REBASE_USER_BUY_IN_SSM'
  | 'RWA_CONTRACT_REBASE_USER_SELL_IN_SSM'
  | 'RISK_LIQ_DEFAULT_USER_IN'
  | 'FIXED_RISK_LIQ_DEFAULT_USER_IN'
  | 'BONUS_GRANT_USER_IN'
  | 'BONUS_EXPIRE_USER_OUT'
  | 'BONUS_TRANSFER_USER_OUT'
  | 'WITHDRAW_TRANSFER_OUT'
  | 'WITHDRAW_TRANSFER_IN'
  | 'DELIVERY_LONG'
  | 'DELIVERY_SHORT'
  | 'FIXED_DELIVERY_LONG'
  | 'FIXED_DELIVERY_SHORT'
  | 'REBASE_COIN_SPLIT_OUT'
  | 'REBASE_COIN_SPLIT_IN'
  | 'REBASE_COIN_MERGE_OUT'
  | 'REBASE_COIN_MERGE_IN';

export type CollateralTypeResponseV3 = 'mainstream' | 'all' | 'custom';

// Account Management Response Types
export interface AccountSymbolConfigV3 {
  category: string;
  symbol: string;
  marginMode: string;
  leverage: string;
}

export interface AccountCoinConfigV3 {
  coin: string;
  leverage: string;
}

export type AccountPermissionV3 =
  | 'uta_mgt'
  | 'uta_trade'
  | 'withdraw'
  | 'copy_futures_position'
  | 'copy_futures_order';

export interface AccountInfoV3 {
  userId: string;
  inviterId: string;
  /**
   * Only set when the calling account is a sub-account.
   * Confirmed by Bitget devs but not yet in their docs: the API returns
   * parentId as an integer, not only the string shown in the docs.
   */
  parentId: string | number;
  channelCode: string;
  channel: string;
  ips: string;
  /**
   * Confirmed by Bitget devs but not yet in their docs: permType uses
   * underscores (read_and_write). readonly is also possible on demo keys.
   */
  permType:
    | 'read-only'
    | 'read-and-write'
    | 'read_only'
    | 'read_and_write'
    | 'readonly';
  permissions: AccountPermissionV3[];
  regisTime: string;
  traderType?: 'trader' | 'not_trader';
}

export type AccountLevelV3 = 'basic' | 'advanced' | 'isolated' | 'delta';

export interface AccountSettingsV3 {
  uid: string;
  accountMode: 'unified' | 'hybrid' | 'upgrading' | 'switching';
  assetMode: string;
  accountLevel: AccountLevelV3;
  holdMode: string;
  stpMode: 'none' | 'cancel_taker' | 'cancel_maker' | 'cancel_both';
  deltaSwitch?: 'yes' | 'no';
  repayMode?: 'auto' | 'manual';
  symbolConfigList: AccountSymbolConfigV3[];
  coinConfigList: AccountCoinConfigV3[];
}

export interface AccountDeltaCoinPositionV3 {
  coin: string;
  positionRatio: string;
}

/** Delta-neutral mode metrics. Available when deltaSwitch is enabled. */
export interface AccountDeltaInfoV3 {
  /** Deprecated, no longer used as a hedge-eligibility criterion */
  deltaEquityRatio: string;
  /** Deprecated, no longer used as a hedge-eligibility criterion */
  deltaThreshold: string;
  positionThreshold: string;
  list: AccountDeltaCoinPositionV3[];
}

export interface AccountAssetV3 {
  coin: string;
  equity: string;
  usdValue: string;
  balance: string;
  /** Coin balance before borrowing-related amounts are deducted */
  balanceOriginal?: string;
  available: string;
  debt: string;
  locked: string;
  /** Position value in USD */
  positionValue?: string;
  /** Account leverage (non-negative) */
  leverage?: string;
  /** USDT bonus amount */
  bonus?: string;
  /** Interest calculation base */
  interestBase?: string;
  /** Platform collateral limit status */
  collateralLimitStatus?:
    | 'normal'
    | 'user_warning'
    | 'platform_warning'
    | 'user_limited'
    | 'platform_limited';
}

export interface BorrowResponseV3 {
  orderId: string;
  clientOid?: string;
}

export interface MaxBorrowableV3 {
  maxBorrowable: string;
}

export interface AccountAssetsV3 {
  accountEquity: string;
  usdtEquity: string;
  btcEquity: string;
  unrealisedPnl: string;
  usdtUnrealisedPnl: string;
  btcUnrealizedPnl: string;
  effEquity: string;
  mmr: string;
  imr: string;
  mgnRatio: string;
  positionMgnRatio: string;
  positionValue?: string;
  leverage?: string;
  assets: AccountAssetV3[];
}

export interface ConvertRecordV3 {
  fromCoin: string;
  fromCoinSize: string;
  toCoin: string;
  toCoinSize: string;
  price: string;
  ts: string;
}

export interface FinancialRecordV3 {
  category: string;
  id: string;
  symbol: string;
  coin: string;
  type: FinancialRecordTypeResponseV3;
  amount: string;
  fee: string;
  balance: string;
  ts: string;
  /** crossed | isolated */
  positionType?: string;
  positionAmount?: string;
  positionBalance?: string;
}

export interface PaymentCoinV3 {
  coin: string;
  size: string;
  amount: string;
}

export interface RepayableCoinV3 {
  coin: string;
  size: string;
  amount: string;
}

export interface RepayResponseV3 {
  result: string;
  repayAmount: string;
}

// Sub-account Management Response Types

export interface CreateSubAccountApiKeyResponseV3 {
  note: string;
  apiKey: string;
  secret: string;
  type: string;
  permissions: string[];
  ips: string[];
}
export interface SubAccountApiKeyV3 {
  apiKey: string;
  note: string;
  type: string;
  permissions: string[];
  ips: string[];
  ts?: string;
}

export interface UpdateSubAccountApiKeyResponseV3 {
  note: string;
  apiKey: string;
  type: string;
  permissions: string[];
  ips: string[];
}

export interface CreateSubAccountResponseV3 {
  username: string;
  subUid: string;
  status: string;
  note: string;
  createdTime: string;
  updatedTime: string;
}

export interface CreateAgentSubAccountResponseV3 {
  username: string;
  subUid: string;
  apiKey: string;
  secret: string;
  note: string;
  createdTime: string;
}

export interface SubAccountV3 {
  subUid: string;
  username: string;
  status: string;
  accountMode: string;
  type: 'normal' | 'virtual' | 'custodian' | 'fund_management';
  note: string;
  createdTime: string;
  updatedTime: string;
}

export interface WithdrawAddressBookEntryV3 {
  coin: string;
  chain: string;
  address: string;
  countryCode: string;
  label: string;
  memo: string;
  type: 'regular' | 'EVM' | 'universal' | 'internal';
  internalType: '' | 'uid' | 'mobile' | 'email';
  createdTime: string;
}

export interface WithdrawAddressBookV3 {
  addressList: WithdrawAddressBookEntryV3[];
  cursor?: string;
}

// Transfer Response Types

export interface AllSymbolFeeRateV3 {
  symbol: string;
  makerFeeRate: string;
  takerFeeRate: string;
}

export interface TransferResponseV3 {
  transferId: string;
  clientOid?: string;
}

export interface SubTransferRecordV3 {
  transferId: string;
  oldTransferId?: string;
  fromType: string;
  toType: string;
  amount: string;
  coin: string;
  fromUserId: string;
  toUserId: string;
  status: string;
  clientOid: string;
  createdTime: string;
  updatedTime: string;
}

export interface SubUnifiedAssetV3 {
  coin: string;
  equity: string;
  usdValue: string;
  balance: string;
  available: string;
  debt: string;
  locked: string;
}

export interface SubUnifiedAssetV3 {
  subUid: string;
  cursor: string;
  assets: SubUnifiedAssetV3[];
}

export interface GetFeeRateResponseV3 {
  makerFeeRate: string;
  takerFeeRate: string;
}

export interface FundingAssetV3 {
  coin: string;
  available: string;
  frozen: string;
  balance: string;
}

// Deposit Response Types

export interface DepositAddressV3 {
  address: string;
  chain: string;
  coin: string;
  tag: string;
  url: string;
}

export interface DepositRecordV3 {
  orderId: string;
  recordId: string;
  coin: string;
  type: 'deposit';
  dest: 'on_chain' | 'internal_transfer';
  size: string;
  status: 'pending' | 'success' | 'fail';
  fromAddress: string;
  toAddress: string;
  chain: string;
  createdTime: string;
  updatedTime: string;
}

// Withdraw Response Types

export interface WithdrawResponseV3 {
  orderId: string;
  clientOid: string;
}

export interface WithdrawRecordV3 {
  orderId: string;
  clientOid: string;
  recordId: string;
  coin: string;
  type: 'withdraw';
  dest: 'on_chain' | 'internal_transfer';
  size: string;
  status: 'pending' | 'success' | 'fail';
  fromAddress: string;
  toAddress: string;
  chain: string;
  fee: string;
  confirm: string;
  tag: string;
  createdTime: string;
  updatedTime: string;
}

export interface MaxTransferableV3 {
  coin: string;
  maxTransfer: string;
  borrowMaxTransfer: string;
}

export interface OpenInterestLimitV3 {
  symbol: string;
  singleUserLimit: string;
  masterSubLimit: string;
  marketMakerLimit: string;
}

export interface TaxRecordV3 {
  id: string;
  coin: string;
  type: string;
  amount: string;
  fee: string;
  balance: string;
  ts: string;
}

export interface CollateralTypeConfigV3 {
  collateralType: CollateralTypeResponseV3;
  /** Returned when collateralType=custom */
  collateralCoins?: string;
}

export interface CustomCollateralCoinV3 {
  collateralCoin: string;
}

export interface PreSetLeverageV3 {
  estMaxOpen?: string;
  estMaxBorrowable?: string;
  requiredMargin: string;
  marginChange: string;
}

export interface MaxWithdrawalV3 {
  coin: string;
  otcMaxWithdrawal: string;
  spotMaxWithdrawal: string;
  utaMaxWithdrawal: string;
  totalMaxWithdrawal: string;
  /** Frozen asset value in USDT, already deducted from the max withdrawable amount */
  frozenValue?: string;
}

export interface MovePositionOrderResultV3 {
  orderId: string;
  clientOid: string;
  code: string;
  msg: string;
}

export interface MovePositionsResponseV3 {
  closePosition: MovePositionOrderResultV3[];
  openPosition: MovePositionOrderResultV3[];
}

export interface MovePositionHistoryV3 {
  category: string;
  fromUid: string;
  toUid: string;
  orderId: string;
  openExecId: string;
  closeExecId: string;
  symbol: string;
  posSide: 'long' | 'short';
  qty: string;
  price: string;
  status: 'processing' | 'completed' | 'failed';
  createdTime: string;
  updatedTime: string;
}

export interface EligibleSymbolV3 {
  symbol: string;
  category: string;
  baseCoin: string;
  quoteCoin: string;
  symbolType?: string;
  buyLimitPriceRatio: string;
  sellLimitPriceRatio: string;
  minOrderQty: string;
  maxOrderQty: string;
  pricePrecision: string;
  quantityPrecision: string;
  quotePrecision: string;
  minOrderAmount: string;
  maxSymbolOrderNum: string;
  maxProductOrderNum: string;
  status: string;
  maintainTime: string;
  areaSymbol?: string;
  maxPositionNum?: string;
  isReality?: string;
  launchTime?: string;
}

export interface EligibleMarginTierItemV3 {
  tier: string;
  minTierValue: string;
  maxTierValue: string;
  leverage: string;
  mmr: string;
}

export interface EligibleMarginTierV3 {
  coin: string;
  tiers: EligibleMarginTierItemV3[];
}

export interface EligibleLoanInfoV3 {
  limit: string;
  masterSubLimit: string;
  /** Bitget spelling */
  platformRemaingQuota: string;
}

export interface EligibleDiscountRateTierV3 {
  tierStartValue: string;
  discountRate: string;
}

export interface EligibleDiscountRateV3 {
  coin: string;
  list: EligibleDiscountRateTierV3[];
}

export interface FundingFinancialRecordV3 {
  id: string;
  coin: string;
  groupType: string;
  type: string;
  amount: string;
  balance: string;
  ts: string;
}

export interface SmallAssetFeeDetailV3 {
  feeRate?: string;
  fee?: string;
  feeCoin?: string;
}

export interface SmallAssetV3 {
  coin: string;
  available?: string;
  estimatedCoin?: string;
  estimatedAmount?: string;
  feeDetail?: SmallAssetFeeDetailV3;
  cTime?: string;
  size?: string;
  usdtValue?: string;
}

export interface SmallAssetsTradeResponseV3 {
  accountType?: 'uta' | 'funding';
  fromCoin?: string;
  toCoin?: string;
  orderId?: string;
  result?: string;
}

export interface SmallAssetsHistoryItemV3 {
  accountType?: 'uta' | 'funding';
  orderId?: string;
  fromCoin?: string;
  fromAmount?: string;
  fromCoinPrice?: string;
  fromCoinSize?: string;
  toCoin?: string;
  toAmount?: string;
  toCoinPrice?: string;
  toCoinSize?: string;
  feeDetail?: SmallAssetFeeDetailV3;
  status?: string;
  createdTime?: string;
  ts?: string;
}

export interface RateLimitQuotaItemV3 {
  uid: string;
  quota: string;
}

export interface RateLimitQuotaV3 {
  category: 'spot' | 'futures' | string;
  quotaList: RateLimitQuotaItemV3[];
  masterSubQuota: string;
  masterSubCap: string;
  cursor: string;
}

export interface StpGroupMemberV3 {
  uid: string;
  joinedTime: string;
}

export interface StpGroupV3 {
  groupId: string;
  groupName: string;
  createdTime: string;
  members?: StpGroupMemberV3[];
}

export interface StpGroupListV3 {
  groups: StpGroupV3[];
}

export interface CreateStpGroupResponseV3 {
  groupId: string;
  groupName: string;
  createdTime: string;
}

export interface StpGroupUidResultV3 {
  uid: string;
}

export interface StpGroupMembersResponseV3 {
  createdTime: string;
  successUids: StpGroupUidResultV3[];
  failedUids: StpGroupUidResultV3[];
}
