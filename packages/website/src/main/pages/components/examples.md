---
title: Examples
---

# Examples

<p class="Lead">Five ways to put Nightshade controls to work at an editorial desk. Try each example and open its source to see how the pieces fit together.</p>

## User profile

The photo and upload button share a column beside the name, email and location fields. The upload button
aligns with the last row of inputs. Save a change, edit again and cancel to return to the saved profile.

<Demo>
    <ProfileExample />
</Demo>

::: details View profile source

<<< ../../components/examples/ProfileExample.vue

<<< ../../controllers/ProfileEditor.ts

:::

## Chat

`InputBase` draws a single frame around a native textarea, attachment controls and the send button.
Press Enter to send or Shift+Enter for another line. Attached files can be downloaded from the conversation.

<Demo class="PanelDemo">
    <ChatExample />
</Demo>

::: details View chat source

<<< ../../components/examples/ChatExample.vue

<<< ../../components/examples/partials/ChatComposer.vue

<<< ../../components/SectionTitle.vue

:::

## Confirmation popup

Anchor the question to the action that opened it. Cancel or press Escape to keep the draft in place.
Confirm to archive it, then use the trigger to restore it.

<Demo>
    <ConfirmationExample />
</Demo>

::: details View popup source

<<< ../../components/examples/ConfirmationExample.vue

:::

## Email inbox

Click a message row to select it, or use the header checkbox to select the whole folder. Topic chips and times
have their own columns. Archive a selection, then restore it to its original folders.

<Demo class="PanelDemo">
    <InboxExample />
</Demo>

::: details View inbox source

<<< ../../components/examples/InboxExample.vue

:::

## Data cards

A single button group picks the week for all three cards. Each card pairs its total with daily counts from
Monday through Sunday and keeps its scale across both weeks.

<Demo>
    <DataCardsExample />
</Demo>

::: details View card source

<<< ../../components/examples/DataCardsExample.vue

:::

<style>
.PanelDemo .Stage {
    padding: 0;
}
</style>
