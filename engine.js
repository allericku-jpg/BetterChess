/* =====================================================================
   BETTERCHESS — ENGINE.JS
   Full Legal Chess Core, Negamax + Alpha-Beta + Quiescence,
   Silent Stockfish Worker (MultiPV 3), Retry Mistake, Follow-Up Lines,
   Tactical Motif Detector & Realistic Accuracy Math
   ===================================================================== */

const FILES = "abcdefgh";
const PIECE_VAL = { p: 100, n: 320, b: 330, r: 500, q: 900, k: 20000 };
const PIECE_NAME = { p: "pawn", n: "knight", b: "bishop", r: "rook", q: "queen", k: "king" };
const UNI_CAP = { p: "♟", n: "♞", b: "♝", r: "♜", q: "♛" };

const CLASS_INFO = {
  brilliant:  { sym: "!!", label: "Brilliant",  color: "#26c2a3" },
  great:      { sym: "!",  label: "Great",      color: "#5c8bb0" },
  best:       { sym: "★",  label: "Best",       color: "#81b64c" },
  good:       { sym: "✓",  label: "Good",       color: "#96bc4b" },
  book:       { sym: "📖", label: "Book",       color: "#a88865" },
  inaccuracy: { sym: "?!", label: "Inaccuracy", color: "#f0c15c" },
  mistake:    { sym: "?",  label: "Mistake",    color: "#e58f2a" },
  blunder:    { sym: "??", label: "Blunder",    color: "#ca3431" }
};

function startState() {
  return parseFEN("rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1");
}

function parseFEN(fen) {
  const parts = fen.trim().split(/\s+/);
  const placement = parts[0] || "";
  const turn = parts[1] || "w";
  const castling = parts[2] || "-";
  const ep = parts[3] || "-";
  const half = parts[4] || "0";
  const full = parts[5] || "1";

  const board = Array(64).fill(null);
  let r = 0, c = 0;
  for (const ch of placement) {
    if (ch === "/") { r++; c = 0; }
    else if (ch >= "1" && ch <= "8") { c += Number(ch); }
    else {
      const color = ch === ch.toUpperCase() ? "w" : "b";
      board[r * 8 + c] = { color, type: ch.toLowerCase() };
      c++;
    }
  }
  return {
    board,
    turn,
    castling,
    ep: ep === "-" ? -1 : sqToIdx(ep),
    half: Number(half),
    full: Number(full)
  };
}

function toFEN(st, short = false) {
  let s = "";
  for (let r = 0; r < 8; r++) {
    let empty = 0;
    for (let c = 0; c < 8; c++) {
      const p = st.board[r * 8 + c];
      if (!p) empty++;
      else {
        if (empty) { s += empty; empty = 0; }
        s += p.color === "w" ? p.type.toUpperCase() : p.type;
      }
    }
    if (empty) s += empty;
    if (r < 7) s += "/";
  }
  if (short) return `${s} ${st.turn}`;
  return `${s} ${st.turn} ${st.castling || "-"} ${st.ep >= 0 ? idxToSq(st.ep) : "-"} ${st.half} ${st.full}`;
}

function cloneState(st) {
  return {
    board: st.board.map(p => (p ? { color: p.color, type: p.type } : null)),
    turn: st.turn,
    castling: st.castling,
    ep: st.ep,
    half: st.half,
    full: st.full
  };
}

function sqToIdx(sq) {
  return (8 - Number(sq[1])) * 8 + FILES.indexOf(sq[0]);
}

function idxToSq(i) {
  return FILES[i % 8] + (8 - Math.floor(i / 8));
}

function isAttacked(st, idx, by) {
  const r = Math.floor(idx / 8), c = idx % 8;
  const pr = by === "w" ? r + 1 : r - 1;
  if (pr >= 0 && pr < 8) {
    if (c > 0) { const p = st.board[pr * 8 + c - 1]; if (p && p.color === by && p.type === "p") return true; }
    if (c < 7) { const p = st.board[pr * 8 + c + 1]; if (p && p.color === by && p.type === "p") return true; }
  }
  for (const [dr, dc] of [[-2,-1],[-2,1],[-1,-2],[-1,2],[1,-2],[1,2],[2,-1],[2,1]]) {
    const nr = r + dr, nc = c + dc;
    if (nr >= 0 && nr < 8 && nc >= 0 && nc < 8) {
      const p = st.board[nr * 8 + nc];
      if (p && p.color === by && p.type === "n") return true;
    }
  }
  for (let dr = -1; dr <= 1; dr++) {
    for (let dc = -1; dc <= 1; dc++) {
      if (!dr && !dc) continue;
      const nr = r + dr, nc = c + dc;
      if (nr >= 0 && nr < 8 && nc >= 0 && nc < 8) {
        const p = st.board[nr * 8 + nc];
        if (p && p.color === by && p.type === "k") return true;
      }
    }
  }
  for (const [dr, dc] of [[-1,0],[1,0],[0,-1],[0,1]]) {
    let nr = r + dr, nc = c + dc;
    while (nr >= 0 && nr < 8 && nc >= 0 && nc < 8) {
      const p = st.board[nr * 8 + nc];
      if (p) {
        if (p.color === by && (p.type === "r" || p.type === "q")) return true;
        break;
      }
      nr += dr; nc += dc;
    }
  }
  for (const [dr, dc] of [[-1,-1],[-1,1],[1,-1],[1,1]]) {
    let nr = r + dr, nc = c + dc;
    while (nr >= 0 && nr < 8 && nc >= 0 && nc < 8) {
      const p = st.board[nr * 8 + nc];
      if (p) {
        if (p.color === by && (p.type === "b" || p.type === "q")) return true;
        break;
      }
      nr += dr; nc += dc;
    }
  }
  return false;
}

function findKing(st, color) {
  for (let i = 0; i < 64; i++) {
    const p = st.board[i];
    if (p && p.color === color && p.type === "k") return i;
  }
  return -1;
}

function inCheck(st, color) {
  const k = findKing(st, color);
  return k >= 0 && isAttacked(st, k, color === "w" ? "b" : "w");
}

function genLegalMoves(st, capturesOnly = false) {
  const moves = [];
  const us = st.turn, them = us === "w" ? "b" : "w";

  for (let i = 0; i < 64; i++) {
    const p = st.board[i];
    if (!p || p.color !== us) continue;
    const r = Math.floor(i / 8), c = i % 8;

    const push = (to, promo = null, epCap = false, castle = null) => {
      if (capturesOnly && !st.board[to] && !epCap && !promo) return;
      const ns = applyRawMove(st, { from: i, to, promo, epCap, castle });
      if (!inCheck(ns, us)) moves.push({ from: i, to, promo, epCap, castle });
    };

    if (p.type === "p") {
      const dir = us === "w" ? -1 : 1;
      const sr = us === "w" ? 6 : 1;
      const pr = us === "w" ? 0 : 7;
      const r1 = r + dir;
      if (r1 >= 0 && r1 < 8) {
        if (!st.board[r1 * 8 + c]) {
          if (r1 === pr) for (const x of ["q", "r", "b", "n"]) push(r1 * 8 + c, x);
          else if (!capturesOnly) {
            push(r1 * 8 + c);
            if (r === sr && !st.board[(r + 2 * dir) * 8 + c]) push((r + 2 * dir) * 8 + c);
          }
        }
        for (const dc of [-1, 1]) {
          const nc = c + dc;
          if (nc < 0 || nc > 7) continue;
          const ti = r1 * 8 + nc;
          const t = st.board[ti];
          if (t && t.color === them) {
            if (r1 === pr) for (const x of ["q", "r", "b", "n"]) push(ti, x);
            else push(ti);
          } else if (ti === st.ep) {
            push(ti, null, true);
          }
        }
      }
    } else if (p.type === "n") {
      for (const [dr, dc] of [[-2,-1],[-2,1],[-1,-2],[-1,2],[1,-2],[1,2],[2,-1],[2,1]]) {
        const nr = r + dr, nc = c + dc;
        if (nr >= 0 && nr < 8 && nc >= 0 && nc < 8) {
          const t = st.board[nr * 8 + nc];
          if (!t || t.color === them) push(nr * 8 + nc);
        }
      }
    } else if (p.type === "b" || p.type === "r" || p.type === "q") {
      const dirs = [];
      if (p.type !== "r") dirs.push([-1,-1],[-1,1],[1,-1],[1,1]);
      if (p.type !== "b") dirs.push([-1,0],[1,0],[0,-1],[0,1]);
      for (const [dr, dc] of dirs) {
        let nr = r + dr, nc = c + dc;
        while (nr >= 0 && nr < 8 && nc >= 0 && nc < 8) {
          const t = st.board[nr * 8 + nc];
          if (!t) push(nr * 8 + nc);
          else { if (t.color === them) push(nr * 8 + nc); break; }
          nr += dr; nc += dc;
        }
      }
    } else if (p.type === "k") {
      for (let dr = -1; dr <= 1; dr++) {
        for (let dc = -1; dc <= 1; dc++) {
          if (!dr && !dc) continue;
          const nr = r + dr, nc = c + dc;
          if (nr >= 0 && nr < 8 && nc >= 0 && nc < 8) {
            const t = st.board[nr * 8 + nc];
            if (!t || t.color === them) push(nr * 8 + nc);
          }
        }
      }
      if (!capturesOnly && !inCheck(st, us)) {
        if (us === "w" && i === 60) {
          if (st.castling.includes("K") && !st.board[61] && !st.board[62] && !isAttacked(st,61,"b") && !isAttacked(st,62,"b")) push(62,null,false,"K");
          if (st.castling.includes("Q") && !st.board[59] && !st.board[58] && !st.board[57] && !isAttacked(st,59,"b") && !isAttacked(st,58,"b")) push(58,null,false,"Q");
        }
        if (us === "b" && i === 4) {
          if (st.castling.includes("k") && !st.board[5] && !st.board[6] && !isAttacked(st,5,"w") && !isAttacked(st,6,"w")) push(6,null,false,"k");
          if (st.castling.includes("q") && !st.board[3] && !st.board[2] && !st.board[1] && !isAttacked(st,3,"w") && !isAttacked(st,2,"w")) push(2,null,false,"q");
        }
      }
    }
  }
  return moves;
}

function applyRawMove(st, m) {
  const ns = cloneState(st);
  const p = ns.board[m.from];
  const cap = ns.board[m.to];
  ns.board[m.from] = null;
  ns.ep = -1;

  if (m.epCap) ns.board[p.color === "w" ? m.to + 8 : m.to - 8] = null;
  if (m.castle === "K") { ns.board[61] = ns.board[63]; ns.board[63] = null; }
  if (m.castle === "Q") { ns.board[59] = ns.board[56]; ns.board[56] = null; }
  if (m.castle === "k") { ns.board[5]  = ns.board[7];  ns.board[7]  = null; }
  if (m.castle === "q") { ns.board[3]  = ns.board[0];  ns.board[0]  = null; }

  ns.board[m.to] = m.promo ? { color: p.color, type: m.promo } : p;
  if (p.type === "p" && Math.abs(m.to - m.from) === 16) ns.ep = (m.from + m.to) / 2;

  if (p.type === "k") {
    ns.castling = p.color === "w" ? ns.castling.replace(/[KQ]/g, "") : ns.castling.replace(/[kq]/g, "");
  }
  if (m.from === 63 || m.to === 63) ns.castling = ns.castling.replace("K", "");
  if (m.from === 56 || m.to === 56) ns.castling = ns.castling.replace("Q", "");
  if (m.from === 7  || m.to === 7)  ns.castling = ns.castling.replace("k", "");
  if (m.from === 0  || m.to === 0)  ns.castling = ns.castling.replace("q", "");
  if (!ns.castling) ns.castling = "-";

  ns.half = (p.type === "p" || cap || m.epCap) ? 0 : st.half + 1;
  if (st.turn === "b") ns.full++;
  ns.turn = st.turn === "w" ? "b" : "w";
  return ns;
}

function toSAN(st, m, ns) {
  if (m.castle === "K" || m.castle === "k") return "O-O" + (inCheck(ns, ns.turn) ? "+" : "");
  if (m.castle === "Q" || m.castle === "q") return "O-O-O" + (inCheck(ns, ns.turn) ? "+" : "");
  const p = st.board[m.from], isCap = !!st.board[m.to] || m.epCap;
  let s = p.type !== "p" ? p.type.toUpperCase() : (isCap ? FILES[m.from % 8] : "");
  if (isCap) s += "x";
  s += idxToSq(m.to);
  if (m.promo) s += "=" + m.promo.toUpperCase();
  if (inCheck(ns, ns.turn)) s += genLegalMoves(ns).length === 0 ? "#" : "+";
  return s;
}

/* Convert UCI string (e.g. "e2e4") to a legal move object */
function uciToMove(st, uci) {
  if (!uci || uci.length < 4) return null;
  const from = sqToIdx(uci.slice(0, 2));
  const to = sqToIdx(uci.slice(2, 4));
  const promo = uci[4] ? uci[4].toLowerCase() : null;
  return genLegalMoves(st).find(m => m.from === from && m.to === to && (m.promo || null) === promo) || null;
}

/* Convert UCI PV array into readable SAN + FEN steps for Follow-Up playback */
function pvToSteps(fenStart, uciList = []) {
  let st = parseFEN(fenStart);
  const steps = [];
  for (const uci of uciList.slice(0, 6)) {
    const mv = uciToMove(st, uci);
    if (!mv) break;
    const ns = applyRawMove(st, mv);
    steps.push({ from: idxToSq(mv.from), to: idxToSq(mv.to), san: toSAN(st, mv, ns), fenAfter: toFEN(ns) });
    st = ns;
  }
  return steps;
}

/* Retry Mistake helper */
function isRetryCorrect(uciPlayed, bestFrom, bestTo) {
  if (!uciPlayed || bestFrom === null || bestTo === null) return false;
  return sqToIdx(uciPlayed.slice(0, 2)) === bestFrom && sqToIdx(uciPlayed.slice(2, 4)) === bestTo;
}

function isInsufficientMaterial(st) {
  const pieces = [];
  for (const p of st.board) if (p && p.type !== "k") pieces.push(p);
  if (pieces.length === 0) return true;
  if (pieces.length === 1 && (pieces[0].type === "n" || pieces[0].type === "b")) return true;
  return false;
}

function getMaterialSummary(st) {
  const base = { p: 8, n: 2, b: 2, r: 2, q: 1 };
  const cnt = { w: { p:0,n:0,b:0,r:0,q:0 }, b: { p:0,n:0,b:0,r:0,q:0 } };
  const val = { w: 0, b: 0 };
  const mapV = { p: 1, n: 3, b: 3, r: 5, q: 9 };

  for (const p of st.board) {
    if (p && p.type !== "k") {
      cnt[p.color][p.type]++;
      val[p.color] += mapV[p.type];
    }
  }
  const capStr = col => {
    const opp = col === "w" ? "b" : "w";
    let s = "";
    for (const t of ["q","r","b","n","p"]) s += UNI_CAP[t].repeat(Math.max(0, base[t] - cnt[opp][t]));
    return s;
  };
  return {
    wCap: capStr("w"),
    bCap: capStr("b"),
    wAdv: Math.max(0, val.w - val.b),
    bAdv: Math.max(0, val.b - val.w)
  };
}

function detectTactic(stBefore, mv, stAfter, bestSan, drop) {
  const movedPiece = stBefore.board[mv.from];
  const oppColor = mv.color === "w" ? "b" : "w";
  const destSq = idxToSq(mv.to);

  if (mv.san.includes("#")) return "Checkmate! Game over.";
  if (movedPiece && movedPiece.type === "k" && !mv.san.startsWith("O-O") && stBefore.full <= 10) {
    return "Moving your king this early forfeits castling rights and leaves it exposed.";
  }
  if (drop >= 10 && movedPiece && movedPiece.type !== "p" && isAttacked(stAfter, mv.to, oppColor) && !isAttacked(stAfter, mv.to, mv.color)) {
    return `That leaves your ${PIECE_NAME[movedPiece.type]} on ${destSq} completely hanging!`;
  }
  if (mv.castle) {
    return "Castling tucks your king to safety and connects your rooks.";
  }
  if (movedPiece && (movedPiece.type === "n" || movedPiece.type === "q" || movedPiece.type === "p")) {
    let targets = 0;
    for (let i = 0; i < 64; i++) {
      const p = stAfter.board[i];
      if (p && p.color === oppColor && (p.type === "k" || p.type === "q" || p.type === "r" || (p.type !== "p" && !isAttacked(stAfter, i, oppColor)))) {
        if (isAttacked(stAfter, i, mv.color)) targets++;
      }
    }
    if (targets >= 2 && drop < 3) return "Nice double attack—your opponent can't save everything!";
  }
  if (drop >= 14 && bestSan && bestSan.includes("#")) {
    return `You missed a forced checkmate starting with ${bestSan}!`;
  }
  return "";
}

/* Local Fallback Evaluator + Quiescence Search */
const CENTER = new Set([27, 28, 35, 36]);
const NEAR = new Set([18, 19, 20, 21, 26, 29, 34, 37, 42, 43, 44, 45]);

function evalPos(st) {
  let score = 0, mat = 0, wDev = 0, bDev = 0, wK = -1, bK = -1;
  for (let i = 0; i < 64; i++) {
    const p = st.board[i];
    if (!p) continue;
    const r = Math.floor(i / 8), c = i % 8, val = PIECE_VAL[p.type];
    if (p.type !== "k") mat += val;
    let pst = 0;
    if (p.type === "p") {
      pst = (p.color === "w" ? 6 - r : r - 1) * 12 + (CENTER.has(i) ? 34 : NEAR.has(i) ? 14 : 0);
    } else if (p.type === "n") {
      pst = CENTER.has(i) ? 36 : NEAR.has(i) ? 18 : (c === 0 || c === 7 || r === 0 || r === 7 ? -26 : 0);
      if (p.color === "w" && i !== 57 && i !== 62) wDev++;
      if (p.color === "b" && i !== 1  && i !== 6)  bDev++;
    } else if (p.type === "b") {
      pst = NEAR.has(i) ? 22 : CENTER.has(i) ? 26 : 0;
      if (p.color === "w" && i !== 58 && i !== 61) wDev++;
      if (p.color === "b" && i !== 2  && i !== 5)  bDev++;
    } else if (p.type === "r") {
      pst = (r === 1 || r === 6) ? 22 : 0;
    } else if (p.type === "k") {
      if (p.color === "w") wK = i; else bK = i;
    }
    score += p.color === "w" ? (val + pst) : -(val + pst);
  }
  if (mat >= 2600) {
    if (wK === 62 || wK === 58) score += 68;
    else if (wK !== 60) score -= 115 + (7 - Math.floor(wK / 8)) * 55;
    if (bK === 6 || bK === 2) score -= 68;
    else if (bK !== 4) score += 115 + Math.floor(bK / 8) * 55;
    score += (wDev - bDev) * 18;
  } else {
    const wDist = Math.abs(Math.floor(wK / 8) - 3.5) + Math.abs((wK % 8) - 3.5);
    const bDist = Math.abs(Math.floor(bK / 8) - 3.5) + Math.abs((bK % 8) - 3.5);
    score += (bDist - wDist) * 16;
  }
  return score;
}

function orderScore(st, m) {
  const c = st.board[m.to];
  return (c ? 10 * PIECE_VAL[c.type] - PIECE_VAL[st.board[m.from].type] : 0) + (m.promo ? 850 : 0) + (m.castle ? 150 : 0);
}

function quiescence(st, a, b, qd) {
  const sp = st.turn === "w" ? evalPos(st) : -evalPos(st);
  if (qd <= 0) return sp;
  if (sp >= b) return b;
  if (a < sp) a = sp;
  const caps = genLegalMoves(st, true).sort((x, y) => orderScore(st, y) - orderScore(st, x));
  for (const m of caps) {
    const sc = -quiescence(applyRawMove(st, m), -b, -a, qd - 1);
    if (sc >= b) return b;
    if (sc > a) a = sc;
  }
  return a;
}

function negamax(st, d, a, b) {
  const moves = genLegalMoves(st);
  if (moves.length === 0) return inCheck(st, st.turn) ? -19000 - d * 10 : 0;
  if (d === 0) return quiescence(st, a, b, 3);
  moves.sort((x, y) => orderScore(st, y) - orderScore(st, x));
  let best = -Infinity;
  for (const m of moves) {
    const val = -negamax(applyRawMove(st, m), d - 1, -b, -a);
    if (val > best) best = val;
    if (val > a) a = val;
    if (a >= b) break;
  }
  return best;
}

function getBestMoves(st, depth = 2, topN = 3) {
  const moves = genLegalMoves(st);
  if (!moves.length) return [];
  return moves.map(m => {
    const ns = applyRawMove(st, m);
    return { move: m, score: -negamax(ns, depth - 1, -25000, 25000), san: toSAN(st, m, ns), pv: [idxToSq(m.from) + idxToSq(m.to) + (m.promo || "")] };
  }).sort((a, b) => b.score - a.score).slice(0, topN);
}

/* Silent Stockfish Worker with MultiPV 3 */
let sfWorker = null, sfReady = false;
function initHiddenEngine() {
  if (sfWorker) return;
  try {
    const blob = new Blob([
      `importScripts('https://cdn.jsdelivr.net/npm/stockfish.js@10.0.2/stockfish.js');`
    ], { type: "application/javascript" });
    sfWorker = new Worker(URL.createObjectURL(blob));
    sfWorker.postMessage("uci");
    sfWorker.onmessage = e => {
      if (e.data === "uciok") {
        sfWorker.postMessage("setoption name MultiPV value 3");
        sfReady = true;
      }
    };
    sfWorker.onerror = () => { sfReady = false; sfWorker = null; };
  } catch (e) { sfReady = false; }
}

function evalWithSF(fen, depth = 12) {
  return new Promise(res => {
    if (!sfWorker || !sfReady) return res(null);
    const pvMap = {};
    const t = setTimeout(() => {
      sfWorker.removeEventListener("message", h);
      resolveLines();
    }, 4500);

    function resolveLines() {
      const lines = Object.keys(pvMap)
        .map(k => pvMap[k])
        .sort((a, b) => a.rank - b.rank);
      if (!lines.length) return res(null);
      res({
        bestMove: lines[0].pv[0] || null,
        scoreCp: lines[0].scoreCp,
        pv: lines[0].pv,
        lines
      });
    }

    function h(e) {
      const l = String(e.data || "");
      if (l.startsWith("info ") && l.includes(" pv ")) {
        const mpvMatch = l.match(/multipv (\d+)/);
        const rank = mpvMatch ? parseInt(mpvMatch[1], 10) : 1;
        let scoreCp = 0;
        const cpM = l.match(/score cp (-?\d+)/);
        const mateM = l.match(/score mate (-?\d+)/);
        if (cpM) scoreCp = parseInt(cpM[1], 10);
        else if (mateM) {
          const pl = parseInt(mateM[1], 10);
          scoreCp = pl >= 0 ? (19000 - pl * 10) : (-19000 - pl * 10);
        }
        const pvStr = l.split(" pv ")[1] || "";
        const pv = pvStr.trim().split(/\s+/).filter(Boolean);
        pvMap[rank] = { rank, scoreCp, pv };
      }
      if (l.startsWith("bestmove")) {
        clearTimeout(t);
        sfWorker.removeEventListener("message", h);
        resolveLines();
      }
    }

    sfWorker.addEventListener("message", h);
    sfWorker.postMessage("position fen " + fen);
    sfWorker.postMessage("go depth " + depth);
  });
}

function cpToWinPct(cp) {
  return 50 + 50 * (2 / (1 + Math.exp(-0.00368208 * cp)) - 1);
}

function moveAccFromDrop(drop) {
  if (drop <= 0.15) return 100;
  return Math.max(0, Math.min(100, 103.1668 * Math.exp(-0.04354 * drop) - 3.1669));
}

function formatEval(cp) {
  if (Math.abs(cp) > 15000) return (cp > 0 ? "M" : "-M") + Math.max(1, Math.round((19500 - Math.abs(cp)) / 20));
  const v = cp / 100;
  return (v > 0 ? "+" : "") + v.toFixed(1);
}
