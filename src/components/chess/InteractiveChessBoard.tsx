"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

type Piece = string;
type Board = (Piece | null)[][];

const FILES = ["a", "b", "c", "d", "e", "f", "g", "h"];
const RANKS = [8, 7, 6, 5, 4, 3, 2, 1];

const INITIAL: Board = [
  ["♜", "♞", "♝", "♛", "♚", "♝", "♞", "♜"],
  ["♟", "♟", "♟", "♟", "♟", "♟", "♟", "♟"],
  [null, null, null, null, null, null, null, null],
  [null, null, null, null, null, null, null, null],
  [null, null, null, null, null, null, null, null],
  [null, null, null, null, null, null, null, null],
  ["♙", "♙", "♙", "♙", "♙", "♙", "♙", "♙"],
  ["♖", "♘", "♗", "♕", "♔", "♗", "♘", "♖"],
];

function isWhite(piece: Piece) {
  return "♙♖♘♗♕♔".includes(piece);
}

function cloneBoard(board: Board): Board {
  return board.map((row) => [...row]);
}

/** Lightweight legal-ish moves for an interactive showcase (not a full chess engine). */
function legalMoves(board: Board, r: number, c: number): [number, number][] {
  const piece = board[r][c];
  if (!piece) return [];
  const white = isWhite(piece);
  const moves: [number, number][] = [];
  const inBounds = (nr: number, nc: number) =>
    nr >= 0 && nr < 8 && nc >= 0 && nc < 8;
  const canLand = (nr: number, nc: number) => {
    const target = board[nr][nc];
    return !target || isWhite(target) !== white;
  };

  const ray = (dr: number, dc: number) => {
    let nr = r + dr;
    let nc = c + dc;
    while (inBounds(nr, nc)) {
      const target = board[nr][nc];
      if (!target) moves.push([nr, nc]);
      else {
        if (isWhite(target) !== white) moves.push([nr, nc]);
        break;
      }
      nr += dr;
      nc += dc;
    }
  };

  const add = (nr: number, nc: number) => {
    if (inBounds(nr, nc) && canLand(nr, nc)) moves.push([nr, nc]);
  };

  switch (piece) {
    case "♙": {
      if (!board[r - 1]?.[c]) {
        add(r - 1, c);
        if (r === 6 && !board[r - 2]?.[c]) add(r - 2, c);
      }
      if (board[r - 1]?.[c - 1] && !isWhite(board[r - 1][c - 1]!))
        add(r - 1, c - 1);
      if (board[r - 1]?.[c + 1] && !isWhite(board[r - 1][c + 1]!))
        add(r - 1, c + 1);
      break;
    }
    case "♟": {
      if (!board[r + 1]?.[c]) {
        add(r + 1, c);
        if (r === 1 && !board[r + 2]?.[c]) add(r + 2, c);
      }
      if (board[r + 1]?.[c - 1] && isWhite(board[r + 1][c - 1]!))
        add(r + 1, c - 1);
      if (board[r + 1]?.[c + 1] && isWhite(board[r + 1][c + 1]!))
        add(r + 1, c + 1);
      break;
    }
    case "♖":
    case "♜":
      ray(1, 0);
      ray(-1, 0);
      ray(0, 1);
      ray(0, -1);
      break;
    case "♗":
    case "♝":
      ray(1, 1);
      ray(1, -1);
      ray(-1, 1);
      ray(-1, -1);
      break;
    case "♕":
    case "♛":
      ray(1, 0);
      ray(-1, 0);
      ray(0, 1);
      ray(0, -1);
      ray(1, 1);
      ray(1, -1);
      ray(-1, 1);
      ray(-1, -1);
      break;
    case "♘":
    case "♞":
      [
        [2, 1],
        [2, -1],
        [-2, 1],
        [-2, -1],
        [1, 2],
        [1, -2],
        [-1, 2],
        [-1, -2],
      ].forEach(([dr, dc]) => add(r + dr, c + dc));
      break;
    case "♔":
    case "♚":
      for (let dr = -1; dr <= 1; dr++) {
        for (let dc = -1; dc <= 1; dc++) {
          if (dr || dc) add(r + dr, c + dc);
        }
      }
      break;
  }

  return moves;
}

export function InteractiveChessBoard() {
  const [board, setBoard] = useState<Board>(() => cloneBoard(INITIAL));
  const [selected, setSelected] = useState<[number, number] | null>(null);
  const [turn, setTurn] = useState<"white" | "black">("white");

  const legal = useMemo(() => {
    if (!selected) return new Set<string>();
    return new Set(
      legalMoves(board, selected[0], selected[1]).map(([r, c]) => `${r},${c}`),
    );
  }, [board, selected]);

  const reset = () => {
    setBoard(cloneBoard(INITIAL));
    setSelected(null);
    setTurn("white");
  };

  const onSquare = (r: number, c: number) => {
    const piece = board[r][c];

    if (selected) {
      const key = `${r},${c}`;
      if (legal.has(key)) {
        const next = cloneBoard(board);
        next[r][c] = next[selected[0]][selected[1]];
        next[selected[0]][selected[1]] = null;
        setBoard(next);
        setSelected(null);
        setTurn((t) => (t === "white" ? "black" : "white"));
        return;
      }
      if (piece && isWhite(piece) === (turn === "white")) {
        setSelected([r, c]);
        return;
      }
      setSelected(null);
      return;
    }

    if (piece && isWhite(piece) === (turn === "white")) {
      setSelected([r, c]);
    }
  };

  return (
    <div className="mx-auto w-full max-w-[min(22rem,100%)] sm:mx-0">
      <div className="mb-3 flex items-center justify-between gap-3 text-xs text-fg-muted">
        <span>
          Turn:{" "}
          <span className="font-medium text-fg capitalize">{turn}</span>
        </span>
        <button
          type="button"
          onClick={reset}
          className="min-h-9 shrink-0 rounded-full border border-line px-3 py-1.5 transition hover:border-accent/40 hover:text-accent"
        >
          Reset
        </button>
      </div>

      {/* Avoid whileInView opacity — nested under Reveal/filter it can stay invisible on mobile */}
      <div className="chess-board" role="grid" aria-label="Interactive chess board">
        {board.map((row, r) =>
          row.map((piece, c) => {
            const light = (r + c) % 2 === 0;
            const isSelected =
              selected?.[0] === r && selected?.[1] === c;
            const isLegal = legal.has(`${r},${c}`);
            return (
              <button
                key={`${r}-${c}`}
                type="button"
                role="gridcell"
                aria-label={`${FILES[c]}${RANKS[r]}${piece ? ` ${piece}` : ""}`}
                onClick={() => onSquare(r, c)}
                className={cn(
                  "chess-square",
                  light ? "light" : "dark",
                  isSelected && "selected",
                  isLegal && "legal",
                )}
              >
                {piece && (
                  <motion.span
                    key={`${r}-${c}-${piece}`}
                    className="chess-piece"
                    initial={{ scale: 0.85, opacity: 0.7 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: "spring", stiffness: 400, damping: 28 }}
                  >
                    {piece}
                  </motion.span>
                )}
              </button>
            );
          }),
        )}
      </div>

      <p className="mt-3 text-xs text-fg-muted">
        Tap a piece, then a highlighted square — a playful board, not a full engine.
      </p>
    </div>
  );
}
