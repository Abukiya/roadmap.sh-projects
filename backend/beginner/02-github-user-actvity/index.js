#!/usr/bin/env node
import "dotenv/config";

const username = process.argv[2];

function formatTime(dateString) {
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return "unknown time";
  const pad = (n) => String(n).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

function formatEvent(event) {
  const repo = event.repo?.name ?? "unknown repository";
  const payload = event.payload ?? {};
  const refName = (ref) => ref?.replace(/^refs\/(heads|tags)\//, "") ?? "unknown";

  switch (event.type) {
    case "PushEvent": {
      const count = payload.distinct_size ?? payload.size ?? payload.commits?.length ?? 0;
      const branch = refName(payload.ref);
      if (count > 0) {
        return `Pushed ${count} commit${count === 1 ? "" : "s"} to ${branch} in ${repo}`;
      }
      return `Pushed to ${branch} in ${repo}`;
    }
    case "IssuesEvent":
      return `${capitalize(payload.action ?? "updated")} issue #${payload.issue?.number} "${payload.issue?.title}" in ${repo}`;
    case "PullRequestEvent": {
      const action = payload.action === "closed" && payload.pull_request?.merged ? "merged" : (payload.action ?? "updated");
      return `${capitalize(action)} pull request #${payload.pull_request?.number} "${payload.pull_request?.title}" in ${repo}`;
    }
    case "WatchEvent":
      return `Starred ${repo}`;
    case "ForkEvent":
      return `Forked ${repo}${payload.forkee?.full_name ? ` to ${payload.forkee.full_name}` : ""}`;
    case "CreateEvent": {
      const refType = payload.ref_type ?? "resource";
      if (refType === "repository") return `Created repository ${repo}`;
      return `Created ${refType} ${payload.ref ?? ""} in ${repo}`.replace(/\s+/g, " ").trim();
    }
    case "DeleteEvent":
      return `Deleted ${payload.ref_type ?? "resource"} ${payload.ref ?? ""} in ${repo}`.replace(/\s+/g, " ").trim();
    case "ReleaseEvent":
      return `${capitalize(payload.action ?? "published")} release ${payload.release?.tag_name ?? payload.release?.name ?? ""} in ${repo}`.replace(/\s+/g, " ").trim();
    case "IssueCommentEvent":
      return `Commented on issue #${payload.issue?.number} "${payload.issue?.title}" in ${repo}`;
    case "PullRequestReviewEvent":
      return `Reviewed pull request #${payload.pull_request?.number} "${payload.pull_request?.title}" in ${repo}`;
    case "PullRequestReviewCommentEvent":
      return `Commented on pull request #${payload.pull_request?.number} "${payload.pull_request?.title}" in ${repo}`;
    case "CommitCommentEvent":
      return `Commented on commit ${payload.comment?.commit_id?.slice(0, 7) ?? ""} in ${repo}`.replace(/\s+/g, " ").trim();
    case "PublicEvent":
      return `Made ${repo} public`;
    case "MemberEvent":
      return `${capitalize(payload.action ?? "updated")} member ${payload.member?.login ?? ""} in ${repo}`.replace(/\s+/g, " ").trim();
    case "GollumEvent": {
      const pages = payload.pages ?? [];
      const page = pages[0];
      if (!page) return `Updated the wiki in ${repo}`;
      return `${capitalize(page.action ?? "updated")} wiki page "${page.page_name}" in ${repo}`;
    }
    default:
      return `Did ${event.type ?? "an activity"} in ${repo}`;
  }
}

function capitalize(text) {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

if (!username) {
  console.error("Please provide a GitHub username.");
  process.exit(1);
}

console.log(`Fetching GitHub activity for user: ${username}`);

try {
  const response = await fetch(
    `https://api.github.com/users/${encodeURIComponent(username)}/events/public`,
    {
      headers: {
        Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
        Accept: "application/vnd.github+json",
      },
    },
  );

  if (!response.ok) {
    if (response.status === 404) {
      throw new Error(`GitHub user "${username}" not found.`);
    }
    if (response.status === 403) {
      throw new Error("GitHub API rate limit exceeded or the token is invalid.");
    }
    throw new Error(`GitHub API request failed with HTTP ${response.status}.`);
  }

  const events = await response.json();

  if (!Array.isArray(events) || events.length === 0) {
    console.log(`No recent public activity found for ${username}.`);
  } else {
    console.log(`Recent activity for ${username}:`);
    for (const event of events) {
      console.log(`• [${formatTime(event.created_at)}] ${formatEvent(event)}`);
    }
  }
} catch (error) {
  console.error(error.message);
  process.exit(1);
}
