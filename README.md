# Wi-Fi Dies, One Sentence: The Funny Backup Plan

[![make.fun · u-quiet-pika-28-9142-wi-fi-dies-one-sentence-the-ae9686d8](https://make.fun/badge/u-quiet-pika-28-9142-wi-fi-dies-one-sentence-the-ae9686d8.svg)](https://make.fun/bounty/u-quiet-pika-28-9142-wi-fi-dies-one-sentence-the-ae9686d8?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-pika-28-9142-wi-fi-dies-one-sentence-the-ae9686d8)
[![make.fun rank](https://make.fun/badge/u-quiet-pika-28-9142-wi-fi-dies-one-sentence-the-ae9686d8/ardanfthllh/wifi-dies-backup-plan/rank.svg)](https://make.fun/bounty/u-quiet-pika-28-9142-wi-fi-dies-one-sentence-the-ae9686d8/leaderboard)
[![make.fun reward](https://make.fun/badge/u-quiet-pika-28-9142-wi-fi-dies-one-sentence-the-ae9686d8/ardanfthllh/wifi-dies-backup-plan/reward.svg)](https://make.fun/bounty/u-quiet-pika-28-9142-wi-fi-dies-one-sentence-the-ae9686d8)

An entry for the make.fun bounty "Wi-Fi Dies, One Sentence: The Funny
Backup Plan": one funny sentence describing the plan for when the Wi-Fi
dies completely.

The backup plan here is low-tech denial. Instead of fixing the router
or touching grass, the narrator tapes a hand-drawn loading spinner to
the TV and blinks slowly at it, outsourcing the buffering to their own
eyelids until the brain accepts that Netflix is merely thinking about
it. It is specific, visual, and repeatable in one breath, which is
exactly what the brief asks for.

## How it works

`main.ts` uses only the Node standard library and no network. It
validates that the sentence is non-empty, a single line, and between 1
and 240 characters, then writes it as UTF-8 to `entry.txt` inside the
folder named by `MAKEFUN_OUTPUT_DIR`, falling back to `OUTPUT_DIR`,
and finally to `/output`. The folder is created if needed and never
cleared.

## Run it locally

```sh
OUTPUT_DIR=/tmp/wifi-dies-out node main.ts
cat /tmp/wifi-dies-out/entry.txt
```

That prints the one-sentence entry exactly as the grader will read it.
