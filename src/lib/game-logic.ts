export type TileState = "empty" | "tbd" | "correct" | "present" | "absent";

export interface TileData {
  letter: string;
  state: TileState;
}

export interface GameState {
  board: TileData[][];
  currentRow: number;
  currentTile: number;
  targetWord: string;
  gameStatus: "playing" | "won" | "lost";
  usedKeys: Record<string, TileState>;
}

export function createEmptyBoard(rows: number = 6, cols: number = 5): TileData[][] {
  return Array.from({ length: rows }, () =>
    Array.from({ length: cols }, () => ({ letter: "", state: "empty" as TileState }))
  );
}

export function evaluateGuess(guess: string, target: string): TileState[] {
  const result: TileState[] = Array(5).fill("absent");
  const targetLetters = target.split("");
  const guessLetters = guess.split("");
  const letterCounts: Record<string, number> = {};

  // Count occurrences of each letter in target
  for (const letter of targetLetters) {
    letterCounts[letter] = (letterCounts[letter] || 0) + 1;
  }

  // First pass: mark correct positions
  for (let i = 0; i < 5; i++) {
    if (guessLetters[i] === targetLetters[i]) {
      result[i] = "correct";
      letterCounts[guessLetters[i]]--;
    }
  }

  // Second pass: mark present letters
  for (let i = 0; i < 5; i++) {
    if (result[i] !== "correct") {
      if (letterCounts[guessLetters[i]] > 0) {
        result[i] = "present";
        letterCounts[guessLetters[i]]--;
      }
    }
  }

  return result;
}

export function updateKeyboardState(
  currentState: Record<string, TileState>,
  guess: string,
  evaluation: TileState[]
): Record<string, TileState> {
  const newState = { ...currentState };
  const letters = guess.split("");

  for (let i = 0; i < letters.length; i++) {
    const letter = letters[i];
    const newTileState = evaluation[i];
    const currentTileState = newState[letter];

    // Only update if the new state is "better" than the current
    // Priority: correct > present > absent > undefined
    if (!currentTileState) {
      newState[letter] = newTileState;
    } else if (currentTileState === "absent" && newTileState !== "absent") {
      newState[letter] = newTileState;
    } else if (currentTileState === "present" && newTileState === "correct") {
      newState[letter] = newTileState;
    }
  }

  return newState;
}
