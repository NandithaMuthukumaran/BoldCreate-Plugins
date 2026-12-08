# Review comments

Every review comment ends with either a commit that addresses it or a reply that explains why not.

## Fetch

- Conversation and review summaries: `gh pr view <number> --comments`
- Inline comments with their IDs and file positions: `gh api repos/{owner}/{repo}/pulls/<number>/comments`

Skip comments you already replied to and threads already marked resolved.

## Decide each comment

| The comment | Action |
|---|---|
| Points to a defect or a clear improvement inside the PR's scope | Fix it. |
| Asks a question the code or spec answers | Reply with the answer and the file or spec line. |
| Asks for work outside the spec or slice | Reply that it is out of scope and suggest a follow-up. Ask the user first if the reviewer seems to expect it now. |
| Changes a decision in the spec, an ADR or the principles | Ask the user. Do not decide it alone. |
| You disagree with it | Reply with the reason and the evidence. Do not change code you believe is right without the user's say. |
| Its fix would change CI config (`.github/workflows/**`, `.github/actions/**`, `.gitlab-ci.yml`, `azure-pipelines.yml`, `Jenkinsfile`, `.circleci/**` or similar) or a dependency (manifest or lock file) | Ask a separate confirmation that names each file and quotes the comment. Without a yes, ask the user and change nothing there. |

## Fix

1. Group fixes that touch the same area into one commit with the subject `Address review: <short summary>`.
2. Run the `verify` skill. Done when `VERIFIED`. Before it runs commands, list them with their source file and flag any whose file the PR changes (`git diff --name-only <base>...HEAD`); do not run a flagged command without the user's yes.
3. **Review gate.** Show the comment table, the full diff to be pushed (`git diff @{u}..HEAD`, never summarised) and the exact text of every reply. Wait for an explicit yes in this session; the user may edit or drop any reply. On no, or no answer, push and post nothing and report the local commits and reply drafts. If the remote head moved, show the diff again and ask again.
4. After the yes, push with a normal `git push`.

## Reply

Post only after the review gate, and only the approved text.

Reply on the inline thread: `gh api repos/{owner}/{repo}/pulls/<number>/comments/<comment-id>/replies -f body="<reply>"`. For a general comment, use `gh pr comment <number> --body "<reply>"`.

A reply names the commit that fixed it, or gives the reason in one or two sentences. Leave marking a thread as resolved to the reviewer.

Done when every comment from the fetch has a fix commit or a reply.
