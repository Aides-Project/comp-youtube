# YouTube for Aides

[简体中文](README.zh-Hans.md)

## Overview

Plan a YouTube playlist in Chat using your own lesson names or numbers. You get an ordered outline to review. The Skill cannot look up videos or create a playlist.

**YouTube access is unavailable pending approval.** Search, channel access, subscriptions, playlist reads and changes, and the uploads widget are unavailable. The following YouTube service instructions apply only after approval.

## Features

**Plan a YouTube playlist** preserves the original lesson references, flags repeats and records your intended visibility. The plan is available in English and Simplified Chinese. It does not change who can see any playlist.

In **Edit widgets**, preview **Recent YouTube uploads** in small (1×1), medium (2×1, default) or large (2×2). The example shows a fictional baking channel. Previewing it does not read your subscriptions or contact YouTube.

### Service features pending approval

- **Search YouTube** sends terms only when you submit a search. Each page returns up to ten videos with title, channel, publication time, video ID and an original link. Copy the link into your browser.
- **YouTube subscriptions** shows subscriptions and uploads from your channel or a selected subscription. The optional **Recent YouTube uploads** widget shows up to four items from one live subscription. Open it to return to subscriptions.
- **YouTube playlists** opens your ordinary playlists with IDs starting with PL. Create a private list, preview an addition, add one copy, move an item in a manually ordered list or remove one copy. Watch history and Watch Later are unavailable.

## Getting started

1. In the intended Area, enable **Plan a YouTube playlist**. Start a new Chat and select the Skill and an available model approved for your text. No channel binding is needed.
2. Enter your own lesson names or numbers, preferred order and intended visibility. Review the outline and any repeated lessons in Chat.

### Setup only after approval

1. Enable the component in the intended Area. By using YouTube features you agree to the [YouTube Terms of Service](https://www.youtube.com/t/terms). Read the [Google Privacy Policy](https://policies.google.com/privacy) and the data handling notes below.
2. **YouTube public search** stays unavailable until the host has approved the official component and the one API project shared with channel OAuth. Only the authorized operator may provision its reviewed, Data API v3 restricted key. Do not create a personal project, supply your own key or switch projects to bypass quota. When available, bind the search connection with only the search permission. No channel login is required.
3. For private resources sign in separately through Accounts using the reviewed YouTube OAuth client. Choose the intended channel, then copy its 24-character ID starting with UC from [YouTube advanced settings](https://www.youtube.com/account_advanced). Bind only this ID, select it in each page and start with read access. If login is unavailable, wait for client approval. Never enter tokens in chat.
4. To add the widget, copy the channel ID from a subscription, select your own bound channel and enter that subscription ID in widget settings. To browse more entries, copy the next page code into the matching field and reload. Clear the code before switching channels or lists.

## Examples

Ask “Plan a private YouTube playlist for Practice, Basics, Practice. Put Basics first and flag repeats.” Check that Basics comes first and both Practice entries remain identifiable. Private is a suggestion in the plan.

### Examples only after approval

- In the playlist page, decide the order and audience. Create a private playlist or check an existing list by ID. Expand the row, enter a video ID from search and preview the title, destination visibility and existing copies. A plus after the count means more than one page. Skip unintended repeats. Approve each addition separately.
- Paste the playlist ID into **Open playlist by ID** and press Return. After each change check the receipt and reload. Positions start at zero. Move the exact playlist item, even when videos repeat. Removing an item keeps the video and other copies.
- If the network drops after a change, reopen YouTube and compare individual item IDs and order. Continue only with unresolved entries after a new preview. A stale revision, unavailable video, different channel or refused permission requires another check. Do not blindly resubmit.

## Requirements

Both devices need Aides 0.8.6 or later with ecosystem services v2 and native presentation 4, plus network access. A YouTube account with a channel is required for private features. API calls consume [project quota](https://developers.google.com/youtube/data/guides/quota_and_compliance_audits). Stop and wait for reset when exhausted. There is no purchase flow. Production access requires project, app identity, OAuth verification, privacy review and applicable audit approval. These have not been verified for this build.

## Permissions

The planning Skill needs no YouTube grants. Use only your own lesson names or numbers. Keep API results, channel data and credentials out of Chat.

### Separate permissions after approval

- Public search uses only the restricted key. Separate Google OAuth requests `openid` and `youtube.readonly` to verify identity and read the selected channel. Request `youtube.force-ssl` additionally only for playlist management. That scope permits broader changes at Google. The host exposes only the four stated mutations, each after approval. Gmail and Drive grants are never reused.
- The host sends queries, selected identifiers and approved changes to YouTube. A public list reveals the selection. Anyone with an unlisted link may share it. Existing audience settings are preserved. YouTube can change between preview and submission, so check the final result on the original site.
- API results are for on-screen display. No media downloads, transcript scraping, model access, persistent API cache, indexing or background sync. Disconnect in Settings → Accounts to revoke access and clear the connection. Remove the widget and bindings to clear local selections. Also review [Google permissions](https://security.google.com/settings/security/permissions). Disconnect public search separately. The operator should revoke a compromised key in Google Cloud.
- Under the [YouTube developer policies](https://developers.google.com/youtube/terms/developer-policies), stop use immediately on revocation. Delete affected data promptly and within seven calendar days of an in-app revocation or deletion request. Refresh or delete any permitted temporary data within 30 days. Removing the component does not delete remote playlists. Check selected resources and disabled actions again after upgrades or rollback.

## Development

Use Node.js 24.12 or later. Set AIDES_COMPONENT_CLI to the absolute path of cli/index.mts in the [pinned tools checkout](https://github.com/Aides-Project/components/tree/62a415fbe88026cf3556d43ffaf778fe7aac7020). Use the CLI and SDK from that same revision.

~~~sh
node "$AIDES_COMPONENT_CLI" inspect
node "$AIDES_COMPONENT_CLI" validate
node "$AIDES_COMPONENT_CLI" locales
node "$AIDES_COMPONENT_CLI" test component test/fixtures/contracts.json
node "$AIDES_COMPONENT_CLI" publication check
node "$AIDES_COMPONENT_CLI" publication check --version 1.0.0
node --test test/*.test.mjs
node "$AIDES_COMPONENT_CLI" package
node "$AIDES_COMPONENT_CLI" verify dist/*.zip dist/*.sha256
~~~

Point AIDES_TEST_YOUTUBE_ARCHIVE at the verified ZIP and run EcoN12 tests in an isolated debug host. Preview all entries in English and Simplified Chinese with normal, empty, denied and error states. Keep a working previous installation for rollback. Test with synthetic data only. No live registration or release is part of testing.

## Contributing

See the [contribution guide](CONTRIBUTING.md) and [development rules](AGENTS.md). Include denial cases and localized examples. Never commit secrets or real channel data.

## License

[MIT](LICENSE) covers the component. YouTube services are subject to their own terms.
