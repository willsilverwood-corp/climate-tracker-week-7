import city from "@/data/city.json";
import verified from "@/data/verified.json";
import flagged from "@/data/flagged.json";
import type { Action, City } from "./types";

export function getCity(): City {
  return city as City;
}

export function getVerifiedActions(): Action[] {
  return (verified as Action[]).filter((a) => a.verification.status === "verified");
}

export function getFlaggedActions(): Action[] {
  return flagged as Action[];
}
