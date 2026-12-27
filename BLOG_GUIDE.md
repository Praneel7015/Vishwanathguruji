# Publishing on Vishwanath Guruji

The website administrator controls publishing from [the website repository](https://github.com/astrologervishwanathguruji-cmd/Vishwanathguruji). Routine posts and corrections need no developer approval, manual file transfers or repository syncing.

## One-time setup for the website administrator

1. Confirm that the website repository's `main` branch contains `.pages.yml` and the updated deployment workflow. Check that the first [website deployment](https://github.com/astrologervishwanathguruji-cmd/Vishwanathguruji/actions) succeeds.
2. Sign in to [Pages CMS](https://app.pagescms.org/) with the GitHub account that owns the website fork. Install the GitHub App for **only** `astrologervishwanathguruji-cmd/Vishwanathguruji`. Use the [free plan](https://pagescms.org/docs/billing/).
3. Open that repository, select **main**, then **Blog posts**. Bookmark this view. Check that you can see the existing articles. If the form is missing, check the repository and branch before changing anything.
4. If you handle all updates, leave **Collaborators** empty. To let a trusted client write and publish, use **Collaborators → Invite collaborator** and enter their email. They must sign in with that address. No GitHub account or shared credentials are needed for an invited editor.
5. Keep GitHub write access with administrators only. Review existing GitHub writers because they also have management access. Enable two-factor authentication on the owner's account. Never share a password, GitHub token or FTP credentials.

**Who can publish?** Every invited editor can publish directly and manage uploaded blog images. The free plan doesn't restrict them to one branch or prevent deletion of uploaded media. The form disables deleting and renaming posts. The media library is separate from the website's original images. Only invite people you trust to publish. Remove access under [Collaborators](https://pagescms.org/docs/guides/collaborators/) when it is no longer needed.

## Write or edit an article

1. Open **Blog posts** on **main**. Choose **Write a post**, or search by title and open the article to update.
2. Enter the title, summary, date and category. The first title gives a new article its link. Use a distinct title in English. Editing the title later keeps the link.
3. Optionally upload a landscape JPG, PNG or WebP up to 5 MB in **New cover image**. Use a new upload when replacing a cover. Leaving the field empty uses the original cover for older posts or a default image for new posts.
4. Write the article in the visual editor. Start with the introduction and use level 2 headings for sections. The newest featured article appears at the top of the blog.
5. Review the entire article, then **Save** once. The date controls ordering, not scheduling. This is a public repository. Images are public on GitHub as soon as they upload.
6. Check the [live blog](https://vishwanathguruji.com/blog/) after the [deployment](https://github.com/astrologervishwanathguruji-cmd/Vishwanathguruji/actions) finishes. You can keep working on other articles while it runs.

## If an update is missing

- Uploading an image alone does not start deployment. Choose it in the article and save the article. Avoid replacing images in place or removing files that other posts may use.
- Check the most recent website deployment. If it is queued, let it finish. If a cover is missing, select a fresh upload in the named article and save again.
- For a temporary connection failure, the administrator can open the latest failed run in Actions and choose **Re-run failed jobs** after other deployments finish.
- To correct a published article, open it, make the correction and save. Previously committed versions remain available in GitHub history.
