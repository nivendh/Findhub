import { Listing, RankBreakdown, RankedListing } from '../types';

const GLOBAL_MEAN_RATING = 4.1;
const MIN_REVIEW_THRESHOLD = 10;

/**
 * Computes the transparent Best-to-Last organic ranking score:
 * Final_Score = (0.50 * Bayesian_Rating) + (0.35 * Distance_Score) + (0.15 * Profile_Completeness) + Verification_Bonus
 */
export function computeRankBreakdown(listing: Listing): RankBreakdown {
  const v = listing.ReviewCount;
  const R = listing.RatingAvg;
  const bayesianRating =
    (v * R + MIN_REVIEW_THRESHOLD * GLOBAL_MEAN_RATING) /
    (v + MIN_REVIEW_THRESHOLD);

  const distanceScore = 1.0 / (1.0 + Math.pow(listing.DistanceKM / 2.0, 2));
  const completenessContribution = 0.15 * listing.ProfileCompleteness;
  const verificationBonus = listing.IsVerified ? 0.5 : 0.0;

  const finalScore =
    0.5 * bayesianRating +
    0.35 * distanceScore +
    completenessContribution +
    verificationBonus;

  return {
    bayesianRating: Number(bayesianRating.toFixed(2)),
    distanceScore: Number(distanceScore.toFixed(2)),
    completenessContribution: Number(completenessContribution.toFixed(2)),
    verificationBonus,
    finalScore: Number(finalScore.toFixed(2)),
  };
}

export function rankListingsBestToLast(listings: Listing[]): RankedListing[] {
  const withScores = listings.map((listing) => ({
    ...listing,
    rankBreakdown: computeRankBreakdown(listing),
    rankPosition: 0,
  }));

  withScores.sort((a, b) => {
    if (b.rankBreakdown.finalScore !== a.rankBreakdown.finalScore) {
      return b.rankBreakdown.finalScore - a.rankBreakdown.finalScore;
    }
    return a.DistanceKM - b.DistanceKM;
  });

  return withScores.map((item, idx) => ({
    ...item,
    rankPosition: idx + 1,
  }));
}
