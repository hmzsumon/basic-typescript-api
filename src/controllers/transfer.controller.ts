/* ───────────────────────────────────────────────────────────
   Transfer Controller
   - GET  /transfer/accounts    → ইউজারের অ্যাকাউন্ট লিস্ট + ব্যালেন্স
   - POST /transfer             → ইনটার্নাল ট্রান্সফার (ভিতরে-ভিতরে)
─────────────────────────────────────────────────────────── */

/* ✅ NEW: transactions + wallet tallies */

/* ────────── helpers ────────── */
const round2 = (n: number) => +Number(n).toFixed(2);

/* ────────── GET /transfer/accounts ────────── */

/* ────────── POST /transfer (internal) ──────────
 * body: { fromId: string|'main', toId: string|'main', amount: number }
 * Rules:
 *  - fromId !== toId
 *  - if transferring OUT of an account → margin ratio >= 150%
 *  - currency must match (simple)
 *  - supports Main balance (user.m_balance) on either side without DB session/txn
 *  - ONLY call updateTeamLiveTradeInfo when main is involved
 *    - fromId === 'main' → +amount
 *    - toId   === 'main' → -amount
 *  - When main is involved, create transactions + wallet tallies
──────────────────────────────────────────────────────────── */
