
import { createContext, useContext, useState, useEffect } from "react";

const StatsContext = createContext();

const GITHUB_USERNAME = "pratik50034";
const LEETCODE_USERNAME = "pratik_dear";

const CACHE_VERSION = "pratik_portfolio_v2";

const CACHE_KEYS = [
  "stale_githubStats",
  "stale_githubCalendar",
  "stale_leetcodeData",
  "stale_leetcodeCalendar",
  "stale_leetcodeContest",
  "stale_leetcodeBadges",
];

// Remove old template owner's cached statistics.
const clearOldCache = () => {
  try {
    if (localStorage.getItem("portfolio_stats_version") !== CACHE_VERSION) {
      CACHE_KEYS.forEach((key) => localStorage.removeItem(key));
      localStorage.setItem("portfolio_stats_version", CACHE_VERSION);
    }
  } catch (error) {
    console.warn("Unable to clear old statistics cache:", error);
  }
};

const emptyCalendar = () => {
  const data = [];
  const today = new Date();

  for (let i = 365; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(today.getDate() - i);

    data.push({
      date: date.toLocaleDateString("en-CA"),
      count: 0,
      level: 0,
    });
  }

  return data;
};

const getLevel = (count) => {
  if (count === 0) return 0;
  if (count <= 2) return 1;
  if (count <= 5) return 2;
  if (count <= 10) return 3;
  return 4;
};

const formatSubmissionCalendar = (submissionCalendar) => {
  const data = emptyCalendar();

  if (!submissionCalendar || typeof submissionCalendar !== "object") {
    return data;
  }

  Object.entries(submissionCalendar).forEach(([timestamp, count]) => {
    const date = new Date(Number(timestamp) * 1000);
    const dateString = date.toLocaleDateString("en-CA");

    const dayEntry = data.find((day) => day.date === dateString);

    if (dayEntry) {
      dayEntry.count = Number(count) || 0;
      dayEntry.level = getLevel(dayEntry.count);
    }
  });

  return data;
};

const formatGithubCalendar = (contributions) => {
  const data = emptyCalendar();

  if (!Array.isArray(contributions)) return data;

  contributions.forEach((contribution) => {
    const dayEntry = data.find(
      (day) => day.date === contribution.date
    );

    if (dayEntry) {
      dayEntry.count = Number(contribution.count) || 0;
      dayEntry.level =
        contribution.level ?? getLevel(dayEntry.count);
    }
  });

  return data;
};

const emptyGithubStats = {
  publicRepos: 0,
  followers: 0,
  totalStars: 0,
  prsCount: 0,
  languages: [],
  otherLanguagesCount: 0,
  totalLanguagesCount: 0,
  contributions: 0,
  contributionsByYear: {},
  repoHistoryLabels: [],
  repoHistoryData: [],
  contribHistoryLabels: [],
  contribHistoryData: [],
};

const emptyLeetcodeData = {
  totalSolved: 0,
  easySolved: 0,
  mediumSolved: 0,
  hardSolved: 0,
  totalQuestions: 0,
  totalEasy: 0,
  totalMedium: 0,
  totalHard: 0,
  ranking: 0,
  reputation: 0,
  contributionPoint: 0,
};

const readCache = (key, fallback) => {
  try {
    const cached = localStorage.getItem(key);
    return cached ? JSON.parse(cached) : fallback;
  } catch {
    return fallback;
  }
};

export const StatsProvider = ({ children }) => {
  const [githubStats, setGithubStats] = useState(() =>
    readCache("stale_githubStats", emptyGithubStats)
  );

  const [githubCalendar, setGithubCalendar] = useState(() =>
    formatGithubCalendar(
      readCache("stale_githubCalendar", [])
    )
  );

  const [githubLoading, setGithubLoading] = useState(true);
  const [githubError, setGithubError] = useState(null);

  const [leetcodeData, setLeetcodeData] = useState(() =>
    readCache("stale_leetcodeData", emptyLeetcodeData)
  );

  const [leetcodeCalendar, setLeetcodeCalendar] = useState(() =>
    readCache("stale_leetcodeCalendar", emptyCalendar())
  );

  const [leetcodeContest, setLeetcodeContest] = useState(() =>
    readCache("stale_leetcodeContest", {
      userContestRanking: null,
      userContestRankingHistory: [],
    })
  );

  const [leetcodeBadges, setLeetcodeBadges] = useState(() =>
    readCache("stale_leetcodeBadges", { badgesCount: 0 })
  );

  const [leetcodeLoading, setLeetcodeLoading] = useState(true);
  const [leetcodeError, setLeetcodeError] = useState(null);

  // Clear old template data before fetching the current user's data.
  useEffect(() => {
    clearOldCache();
  }, []);

  // ---------------- GITHUB STATS ----------------

  useEffect(() => {
    let active = true;

    const fetchGithubStats = async () => {
      try {
        setGithubLoading(true);
        setGithubError(null);

        const headers = {
          Accept: "application/vnd.github+json",
        };

        const requests = await Promise.allSettled([
          fetch(`https://api.github.com/users/pratik50034`, {
            headers,
          }),
          fetch(
            `https://api.github.com/users/pratik50034/repos?per_page=100&sort=created`,
            { headers }
          ),
          fetch(
            `https://api.github.com/search/issues?q=author:pratik50034+type:pr`,
            { headers }
          ),
          fetch(
            `https://github-contributions-api.jogruber.de/v4/pratik50034`
          ),
        ]);

        const getResponse = (index) =>
          requests[index].status === "fulfilled"
            ? requests[index].value
            : null;

        const profileRes = getResponse(0);
        const reposRes = getResponse(1);
        const prsRes = getResponse(2);
        const contribsRes = getResponse(3);

        let profile = null;
        let repos = [];
        let prs = null;
        let contributionsData = null;

        if (profileRes?.ok) profile = await profileRes.json();
        if (reposRes?.ok) repos = await reposRes.json();
        if (prsRes?.ok) prs = await prsRes.json();
        if (contribsRes?.ok) {
          contributionsData = await contribsRes.json();
        }

        if (!profile && !reposRes?.ok && !contribsRes?.ok) {
          throw new Error(
            "Unable to retrieve GitHub data. Please try again later."
          );
        }

        // Repository statistics
        const langCounts = {};
        let totalStars = 0;
        let totalReposWithLang = 0;

        repos.forEach((repo) => {
          totalStars += repo.stargazers_count || 0;

          if (repo.language) {
            langCounts[repo.language] =
              (langCounts[repo.language] || 0) + 1;

            totalReposWithLang++;
          }
        });

        const sortedLanguages = Object.entries(langCounts)
          .sort((a, b) => b[1] - a[1])
          .map(([name, count]) => ({
            name,
            count,
            percentage:
              totalReposWithLang > 0
                ? (count / totalReposWithLang) * 100
                : 0,
          }));

        const languages = sortedLanguages.slice(0, 4);

        if (sortedLanguages.length > 4) {
          const otherCount = sortedLanguages
            .slice(4)
            .reduce((sum, language) => sum + language.count, 0);

          languages.push({
            name: "Other",
            count: otherCount,
            percentage:
              totalReposWithLang > 0
                ? (otherCount / totalReposWithLang) * 100
                : 0,
          });
        }

        // Repository growth history
        const sortedRepos = [...repos].sort(
          (a, b) =>
            new Date(a.created_at) - new Date(b.created_at)
        );

        const repoHistoryLabels = [];
        const repoHistoryData = [];
        const monthlyRepoCounts = {};

        sortedRepos.forEach((repo) => {
          const label = new Date(repo.created_at).toLocaleDateString(
            "en-US",
            { month: "short", year: "2-digit" }
          );

          monthlyRepoCounts[label] =
            (monthlyRepoCounts[label] || 0) + 1;
        });

        if (sortedRepos.length > 0) {
          let current = new Date(sortedRepos[0].created_at);
          current = new Date(
            current.getFullYear(),
            current.getMonth(),
            1
          );

          const end = new Date();

          let runningTotal = 0;

          while (current <= end) {
            const label = current.toLocaleDateString("en-US", {
              month: "short",
              year: "2-digit",
            });

            runningTotal += monthlyRepoCounts[label] || 0;

            repoHistoryLabels.push(label);
            repoHistoryData.push(runningTotal);

            current.setMonth(current.getMonth() + 1);
          }
        }

        // Contribution history
        const contributionsByYear =
          contributionsData?.total || {};

        const contributions = Object.values(
          contributionsByYear
        ).reduce((sum, value) => sum + Number(value || 0), 0);

        const contribHistoryLabels = [];
        const contribHistoryData = [];

        if (Array.isArray(contributionsData?.contributions)) {
          const monthlyCounts = {};

          contributionsData.contributions.forEach((item) => {
            const label = new Date(item.date).toLocaleDateString(
              "en-US",
              { month: "short", year: "2-digit" }
            );

            monthlyCounts[label] =
              (monthlyCounts[label] || 0) + item.count;
          });

          Object.entries(monthlyCounts).forEach(([label, count]) => {
            contribHistoryLabels.push(label);
            contribHistoryData.push(count);
          });
        }

        const compiledStats = {
          publicRepos: profile?.public_repos ?? 0,
          followers: profile?.followers ?? 0,
          totalStars,
          prsCount: prs?.total_count ?? 0,
          languages,
          otherLanguagesCount: Math.max(
            sortedLanguages.length - 4,
            0
          ),
          totalLanguagesCount: totalReposWithLang,
          contributions,
          contributionsByYear,
          repoHistoryLabels,
          repoHistoryData,
          contribHistoryLabels,
          contribHistoryData,
        };

        if (!active) return;

        setGithubStats(compiledStats);

        if (Array.isArray(contributionsData?.contributions)) {
          setGithubCalendar(
            formatGithubCalendar(contributionsData.contributions)
          );
        }

        try {
          localStorage.setItem(
            "stale_githubStats",
            JSON.stringify(compiledStats)
          );

          if (Array.isArray(contributionsData?.contributions)) {
            localStorage.setItem(
              "stale_githubCalendar",
              JSON.stringify(contributionsData.contributions)
            );
          }
        } catch (error) {
          console.warn("GitHub cache error:", error);
        }
      } catch (error) {
        if (active) {
          console.error("GitHub stats error:", error);
          setGithubError(error.message);
        }
      } finally {
        if (active) setGithubLoading(false);
      }
    };

    fetchGithubStats();

    return () => {
      active = false;
    };
  }, []);

  // ---------------- LEETCODE STATS ----------------

  useEffect(() => {
    let active = true;

    const fetchLeetcodeStats = async () => {
      try {
        setLeetcodeLoading(true);
        setLeetcodeError(null);

        const baseUrl = "https://alfa-leetcode-api.onrender.com";

        const [profileRes, contestRes, badgesRes] =
          await Promise.allSettled([
            fetch(`${baseUrl}/pratik_dear/profile`),
            fetch(
              `${baseUrl}/userContestRankingInfo/pratik_dear`
            ),
            fetch(`${baseUrl}/pratik_dear/badges`),
          ]);

        const getJson = async (result) => {
          if (result.status !== "fulfilled" || !result.value.ok) {
            return null;
          }

          return result.value.json();
        };

        const [profile, contestData, badgesData] =
          await Promise.all([
            getJson(profileRes),
            getJson(contestRes),
            getJson(badgesRes),
          ]);

        if (!profile) {
          throw new Error(
            "Unable to retrieve LeetCode profile. Check the username or try again later."
          );
        }

        if (!active) return;

        let submissionCalendar = profile.submissionCalendar;

        if (typeof submissionCalendar === "string") {
          try {
            submissionCalendar = JSON.parse(submissionCalendar);
          } catch {
            submissionCalendar = {};
          }
        }

        const mergedData = {
          totalSolved: profile.totalSolved ?? 0,
          easySolved: profile.easySolved ?? 0,
          mediumSolved: profile.mediumSolved ?? 0,
          hardSolved: profile.hardSolved ?? 0,
          totalQuestions: profile.totalQuestions ?? 0,
          totalEasy: profile.totalEasy ?? 0,
          totalMedium: profile.totalMedium ?? 0,
          totalHard: profile.totalHard ?? 0,
          ranking: profile.ranking ?? 0,
          reputation: profile.reputation ?? 0,
          contributionPoint:
            profile.contributionPoint ??
            profile.contributionPoints ??
            0,
        };

        setLeetcodeData(mergedData);

        if (submissionCalendar) {
          const formattedCalendar =
            formatSubmissionCalendar(submissionCalendar);

          setLeetcodeCalendar(formattedCalendar);

          localStorage.setItem(
            "stale_leetcodeCalendar",
            JSON.stringify(formattedCalendar)
          );
        }

        if (contestData) setLeetcodeContest(contestData);
        if (badgesData) setLeetcodeBadges(badgesData);

        localStorage.setItem(
          "stale_leetcodeData",
          JSON.stringify(mergedData)
        );

        if (contestData) {
          localStorage.setItem(
            "stale_leetcodeContest",
            JSON.stringify(contestData)
          );
        }

        if (badgesData) {
          localStorage.setItem(
            "stale_leetcodeBadges",
            JSON.stringify(badgesData)
          );
        }
      } catch (error) {
        if (active) {
          console.error("LeetCode stats error:", error);
          setLeetcodeError(error.message);
        }
      } finally {
        if (active) setLeetcodeLoading(false);
      }
    };

    fetchLeetcodeStats();

    return () => {
      active = false;
    };
  }, []);

  return (
    <StatsContext.Provider
      value={{
        githubStats,
        githubCalendar,
        githubLoading,
        githubError,
        leetcodeData,
        leetcodeCalendar,
        leetcodeContest,
        leetcodeBadges,
        leetcodeLoading,
        leetcodeError,
      }}
    >
      {children}
    </StatsContext.Provider>
  );
};

export const useStats = () => {
  const context = useContext(StatsContext);

  if (!context) {
    throw new Error(
      "useStats must be used within a StatsProvider"
    );
  }

  return context;
};
