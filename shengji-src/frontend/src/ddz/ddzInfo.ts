import type { DdzRound } from "../gen-types";

/// The stake and what raised it, once there is a landlord.
export const ddzInfo = (round: DdzRound): string[] => {
  const landlord = round.landlord ?? null;
  if (landlord === null) {
    return [];
  }
  const info = [`Stake ${round.stake}`];
  const doubled = round.doubles.some(
    (d, seat) => seat !== landlord && d === true,
  );
  if (doubled) {
    info.push(round.doubles[landlord] === true ? "redoubled" : "doubled");
  }
  if (round.bombs > 0) {
    info.push(`bombs ${round.bombs}`);
  }
  if (round.result?.spring === true) {
    info.push("spring");
  }
  return info;
};
