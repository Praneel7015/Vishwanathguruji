# Publishing blog posts with Pages CMS

## Set up a development trial

1. The repository owner signs in at [Pages CMS](https://app.pagescms.org/) using GitHub. Install the app for only `Praneel7015/Vishwanathguruji` for the trial.
2. Open the project and choose `feature/pages-cms`. Confirm that **Blog posts** lists the existing articles. The GoDaddy workflow runs only on the production fork's main branch. Trial commits can still be visible on GitHub or in previews. Use public sample content only.
3. As the owner, test creating a post with a new cover and editing it. Check both the saved Markdown and the rendered page. Remove trial posts and unused test uploads in Git before merging.
4. To go live, merge the reviewed changes into the parent main branch, sync the production fork, and have its owner install Pages CMS for `astrologervishwanathguruji-cmd/Vishwanathguruji`. Open that fork's `main` for publishing. Check the first deployment in GitHub Actions.

## Control access

Only a trusted owner should manage the GitHub installation. Use two-factor authentication and separate accounts. Never send editors a GitHub token, password or FTP credentials.

- For one owner who writes the posts, leave **Collaborators** empty. Review GitHub write access because writers are CMS managers.
- For other editors, use [individual email invitations](https://pagescms.org/docs/guides/collaborators/). On hosted Pro, create a [Blog editors role](https://pagescms.org/docs/guides/roles/) first. Restrict it to the intended branch. Allow Blog posts View, Create and Edit, and Media View and Upload. Leave deletion, replacement, renaming and action permissions off. Remove Full access when assigning the role.
- Without roles, collaborators can change shared images across branches. The image folder contains site artwork too. Keep access owner-only if these permissions are too broad. Hiding settings and disabling post deletion in the form do not restrict direct GitHub access.
- Test permissions with a separate collaborator account. Check that replacing a site image, deleting a post and writing to another branch are blocked. Remove departing editors from Collaborators and review GitHub access separately.

## Write or update a post

1. Open **Blog posts** and choose **Write a post** or search for an existing title.
2. Enter a title and a unique URL ending such as `understanding-vedic-timing`. Leave an existing URL ending unchanged. It controls the published link even if the filename stays the same.
3. Add the summary, date, category and a landscape JPG, PNG or WebP cover up to 5 MB. Choose an existing cover or upload a new one. Avoid replacing shared images.
4. Write the article in the visual editor. The page already displays the title. Use heading level 2 for sections. The newest featured article gets the top spot.
5. Review before saving. **Saving on the production branch starts publication.** A future date does not schedule a post. Uploads can trigger their own build.
6. Check [production Actions](https://github.com/astrologervishwanathguruji-cmd/Vishwanathguruji/actions) and the [blog](https://vishwanathguruji.com/blog/). If the build fails, correct the named post or missing cover and save again.

## Developer checks

Run `npm run prebuild` to check the posts, URL endings and covers. Run `npm run build` to check the full static export. To undo a published edit, revert the affected commit in the production fork, keeping any images still in use. Before deploying code changes, bring new client posts back into the parent repository.

### Manual fallback

Save the cover in `public/images/` and the article in `src/content/blogs/understanding-vedic-timing.md`. Adapt this template, run the checks, and commit the cover and article together on the intended branch.

```markdown
---
slug: "understanding-vedic-timing"
title: "Understanding Vedic Timing"
excerpt: "An introduction to how families traditionally choose a date for an event."
date: "2026-08-01"
image: "/images/understanding-vedic-timing.jpg"
category: "Astrology"
featured: false
---

Write the introduction here.

## First section

Write the section here.
```
