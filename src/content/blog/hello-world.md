---
title: Hello, world
description: Why I started this blog after nine years of writing software.
date: 2026-11-19
category: life
tags: [meta, career]
---

After nine years of building software, I've collected a lot of notes in a lot of places. This blog is where I'll clean them up and share them.

## What to expect

- Practical write-ups on **backend systems** and APIs
- Lessons from projects that went well, and ones that didn't
- Small tools and snippets I keep reaching for

## A quick code sample

```ts
export function retry<T>(fn: () => Promise<T>, attempts = 3): Promise<T> {
  return fn().catch((err) => {
    if (attempts <= 1) throw err;
    return retry(fn, attempts - 1);
  });
}
```

> Make it work, make it right, make it fast, in that order.

Thanks for reading. You can follow along with the [RSS feed](/rss.xml).
