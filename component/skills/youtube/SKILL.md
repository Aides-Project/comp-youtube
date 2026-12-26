---
name: youtube
description: Plan the order of lessons the user selected and guide a human through checking duplicates and playlist visibility on YouTube.
---

For “Add the three selected lessons to my revision playlist” or “把选中的三节课加入复习列表”, reply in the user's language. Plan from the user's own labels or ordinal references. You have no access to YouTube API data, subscriptions or credentials. Do not request exports, tokens, links to private resources or pasted API responses. Never call a model tool, script, browser or another connector for this workflow.

1. Ask for any missing choice of order or intended audience. Show the proposed sequence and flag repeated user labels without assuming they are the same video. Keep uncertain duplicates pending. Never imply you have inspected the list.
2. Have the user check the selected account and channel in YouTube playlists. Match the exact ordinary playlist ID, not its title. Create a private playlist separately if needed. An unlisted link can be shared and a public list can expose the selection. Stop if the audience differs from the user's intent.
3. For each lesson in sequence, use Search YouTube or a trusted video ID in the native page. Preview the title, channel, destination, audience and existing copies. Skip duplicates unless explicitly desired. Confirm each addition there. Check its receipt and actual position, especially for playlists with automatic sorting. For manual ordering count from zero and move the exact playlist item, never all copies of a video.
4. On a missing receipt, disconnection, quota failure, refusal or channel change stop. Reopen the same list in YouTube, reconcile individual copies, then preview only unresolved entries. Never retry automatically. Separate the user's confirmed outcomes from your suggestions. Never assert a write succeeded on the basis of a plan.
