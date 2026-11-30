---
title: Fixes and pull requests
description: Let Clara prepare a change to your website's code, review it and open a draft pull request.
order: 5
---
# Fixes and pull requests

A pull request is GitHub's way of proposing a change for review. For some findings Clara can prepare the change itself. You see exactly what would change, check the result, and then Clara opens a draft pull request on GitHub. Nothing is merged or deployed until you do it.

**Where to find it:** global search → **Website visibility** → your website (or **My work** → the website)

## Before you start

1. Connect GitHub. If you didn't during setup, click **Connect GitHub** in the **Website code** panel on the overview.
2. Choose the repository. In **Website code**, open **Choose a repository** (or **Repository settings**) and fill in:
   - **Repository**: the one behind your website.
   - **Base branch**: leave empty to use the default branch.
   - **Site folder**: where the site lives, if not the whole repository.
   - **Folders Clara may change**: one per line. Empty means all of the site folder.
   - **Page mappings**: one per line, a page address and the file behind it, for example `/pricing content/pricing.md`.
3. Click **Save repository**.

If the connection can read the repository but not push to it, the panel says "Clara won't offer pull requests." Reconnect GitHub with an account that can push.

> **Note:** Choosing a repository needs access to the organization's GitHub connection. Others see the panel but can't change it.

## Prepare a change

1. Open **Recommendations** and find an item that says "Clara can prepare the change".
2. Click **Prepare change**. The change page opens with the status **Preparing** while Clara reads the repository and drafts the change.
3. When the status is **Ready for review**, read the page. See the next section.

If the recommendation can't be changed automatically, the status is **Manual change** and the page tells you what to do by hand. **Couldn't prepare** means Clara stopped. Click **Prepare again**.

<!-- CLIP: grow/fix-prepare — Clicking Prepare change on a recommendation and landing on the change page as it becomes Ready for review -->

## Review the change

The page title is the pull request title, or "Source change". It shows:

- **Changes**: the exact lines that would change in your repository.
- **Site build**: whether Clara built your site before and after the change. A table headed "On the built page" compares values such as the page title, the short description search engines show (meta description), the preferred address of the page (canonical) and the main heading, before and after. It also lists **Pages the change reaches**. A page that changes without being meant to is marked "also changed".
- **Expected effect** and **Checks**, each showing Ran, Failed or Not run.
- **Uncertainties**: what Clara couldn't check. High-impact ones are in red. Read these first.
- **Pull request**: the title and text that Clara will use on GitHub.
- **Evidence**: the page and what the check read there.

If there is more than one **Versions** number, you can open each and compare.

## Create the draft pull request

1. In the **Create the pull request** panel, check that it names the version you reviewed.
2. Click **Create draft PR**.
3. Clara commits exactly the change shown to a new branch and opens a **draft** pull request. The status becomes **Draft PR open** and a **View pull request** link appears.
4. Review and merge the pull request on GitHub, the way you usually do.

<!-- CLIP: grow/fix-review-create-pr — Scrolling the change page (Changes, Site build, Uncertainties) then clicking Create draft PR; status Draft PR open and the View pull request link -->

Your approval is for the version shown. If Clara prepares a newer version, that one needs its own review.

> **Note:** Opening a pull request needs the Editor role and permission to use the organization's GitHub connection. Without them the button is disabled.

> **Note:** Clara changes only page content and templates inside the folders you allow, never build, dependency, CI or secret files. Every change goes through a draft pull request that you review.

## After you merge

The status follows the pull request:

- **Draft PR open**
- **Merged**, then **Awaiting deployment**
- **Live**: a recheck read the change on the live page
- **Not seen live**: the recheck did not find the change
- **PR closed**: the pull request was closed without merging, and the recommendation is open again
- **Changed outside Clara**: someone edited the branch after it opened

A merge isn't a deployment. Clara rechecks the live page 10 minutes, 1, 6, 24 and 72 hours after the merge. Click **Check again** to recheck now. Comments reviewers leave on the pull request that Clara takes up appear under **Review**.

## Ask Clara about the change

1. In **Talk to Clara about this change**, type a question, for example "Why this title?"
2. Or ask for something different, for example "Do the same for every project page."
3. A change you ask for becomes a new version to review. Once a pull request is open, Clara adds your change to it as a new commit.
4. To start over, go to the **Prepare again** panel and click **Prepare again**. It reads the repository and the latest check again and drafts a new version.

<!-- CLIP: grow/fix-chat — Typing a question in Talk to Clara about this change and reading the answer -->

## FAQ

**Will Clara change my live site?** No. It opens a draft pull request. Your site changes only when you merge it and it is deployed.

**Who merges?** You or your team, on GitHub.

**Why can't I see Prepare change?** The item may not be one Clara can change, GitHub may not be connected, or the repository isn't chosen or can't be pushed to. Check the **Website code** panel.

**What if I edit the branch myself?** Clara notices. The status shows **Changed outside Clara** and the page says the branch was updated outside Clara.

**Why is a change marked Out of date?** Something replaced it, for example you approved another version of the same change, or the repository settings changed. The page gives the reason. Click **Prepare again** if you still want it.

## Next steps
- [Recommendations](/docs/grow/recommendations)
- [History and trends](/docs/grow/history-and-trends)
- [Review and share your work](/docs/publish/review-and-approvals)
