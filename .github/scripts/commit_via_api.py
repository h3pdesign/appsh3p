#!/usr/bin/env python3
"""Commit the staged changes to the checked-out branch through the GitHub API.

GitHub signs commits made with createCommitOnBranch, so branch rules that
require signed commits accept them. Plain `git push` from a runner is unsigned.

Usage: GH_TOKEN=... commit_via_api.py MESSAGE [OWNER/REPO]
OWNER/REPO defaults to $GITHUB_REPOSITORY. Run it inside the target checkout.
"""
import base64
import json
import os
import subprocess
import sys
import time

ATTEMPTS = 3
MUTATION = """mutation($input: CreateCommitOnBranchInput!) {
  createCommitOnBranch(input: $input) { commit { oid signature { isValid } } }
}"""


def git(*args):
    return subprocess.run(["git", *args], check=True, stdout=subprocess.PIPE).stdout


def text(*args):
    return git(*args).decode().strip()


def file_changes(base):
    """Differences between base and HEAD, as the API's FileChanges input."""
    additions, deletions = [], []
    fields = git("diff", "--raw", "-z", "--no-renames", base, "HEAD").decode().split("\0")
    for meta, path in zip(fields[::2], fields[1::2]):
        _, mode, _, _, status = meta.split()
        if status == "D":
            deletions.append({"path": path})
        elif mode != "100644":
            sys.exit(f"::error::{path} has mode {mode}; the API can only commit regular files")
        else:
            content = base64.b64encode(git("cat-file", "blob", f"HEAD:{path}")).decode()
            additions.append({"path": path, "contents": content})
    return {"additions": additions, "deletions": deletions}


def create_commit(repo, branch, message, base, changes):
    headline, _, body = message.partition("\n")
    payload = {"query": MUTATION, "variables": {"input": {
        "branch": {"repositoryNameWithOwner": repo, "branchName": branch},
        "message": {"headline": headline, "body": body.strip()},
        "expectedHeadOid": base,
        "fileChanges": changes,
    }}}
    result = subprocess.run(["gh", "api", "graphql", "--input", "-"],
                            input=json.dumps(payload).encode(), stdout=subprocess.PIPE)
    if result.returncode != 0:
        return None
    return json.loads(result.stdout)["data"]["createCommitOnBranch"]["commit"]


def main():
    message = sys.argv[1]
    repo = sys.argv[2] if len(sys.argv) > 2 else os.environ["GITHUB_REPOSITORY"]
    if subprocess.run(["git", "diff", "--cached", "--quiet"]).returncode == 0:
        print("No changes to commit.")
        return
    branch = text("symbolic-ref", "--short", "HEAD")
    remote = f"refs/remotes/origin/{branch}"
    base = text("rev-parse", "HEAD")

    # This local commit is never pushed. It lets git rebase the change if the branch moves.
    git("config", "user.name", "github-actions[bot]")
    git("config", "user.email", "41898282+github-actions[bot]@users.noreply.github.com")
    git("-c", "commit.gpgsign=false", "commit", "--quiet", "-m", message)

    for attempt in range(1, ATTEMPTS + 1):
        changes = file_changes(base)
        if not changes["additions"] and not changes["deletions"]:
            print("The branch already contains these changes.")
            return
        commit = create_commit(repo, branch, message, base, changes)
        if commit:
            signed = bool(commit["signature"] and commit["signature"]["isValid"])
            print(f"Committed {commit['oid']} to {repo}@{branch} (signed: {signed})")
            if not signed:
                print("::warning::GitHub did not sign this commit")
            return
        if attempt < ATTEMPTS:
            print(f"Commit rejected (attempt {attempt}), rebasing and retrying...", flush=True)
            time.sleep(2 * attempt)
            git("fetch", "--quiet", "origin", f"+refs/heads/{branch}:{remote}")
            git("-c", "commit.gpgsign=false", "rebase", "--quiet", "--autostash", remote)
            base = text("rev-parse", remote)
    sys.exit(f"::error::Commit failed after {ATTEMPTS} attempts")


if __name__ == "__main__":
    main()
