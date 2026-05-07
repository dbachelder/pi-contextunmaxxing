# pi-contextunmaxxing

A tiny [pi](https://github.com/earendil-works/pi-mono) package that auto-compacts session context once it exceeds **200,000 tokens**.

This package uses a fixed token threshold only:
- no percentage math
- no model-specific scaling
- same behavior even when you switch models

## Install

```bash
pi install git:github.com/dbachelder/pi-contextunmaxxing
```

Or test it without installing:

```bash
pi -e git:github.com/dbachelder/pi-contextunmaxxing
```

## What it does

The extension watches context usage and triggers pi compaction when the current session goes above **200k tokens**.

It checks at two points:
- after each completed agent run
- after model switches

That means if you change models while already above the threshold, it will compact immediately.

## How it works

The extension uses pi's extension API:
- `ctx.getContextUsage()` to read the current token count
- `ctx.compact()` to trigger compaction

It also provides a focused compaction instruction so summaries preserve:
- current goal
- key decisions
- files read or modified
- unresolved issues
- exact next steps

## Files

- `extensions/contextunmaxxing.ts` - the extension

## Local development

Load directly from disk:

```bash
pi -e /absolute/path/to/pi-contextunmaxxing
```

Or clone into your pi extensions folder and reload pi:

```bash
cp extensions/contextunmaxxing.ts ~/.pi/agent/extensions/contextunmaxxing.ts
```

Then run:

```bash
/reload
```

## License

MIT
