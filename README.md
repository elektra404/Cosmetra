# Cosmetra

This site is built with [Eleventy](https://www.11ty.dev/). Existing HTML pages and static assets are copied into `_site` when the site is built.

## Run locally

```sh
npm install
npm start
```

## Build

```sh
npm run build
```

The generated site is written to `_site/`.

## Add a report

Create a Markdown file in `reports/` with front matter for its title, category, summary, location, country, city-centre latitude and longitude, UTC date, and status. The `report.njk` layout supplies the shared site frame; it shows the sighting status for `UFO` reports and a general “Report” label for other categories. Coordinates generate the clickable dots on the homepage map and mark approximate city centres unless the source report gives a more precise location. For example:

```md
---
title: Lights above Rotterdam
category: UFO
description: A short summary shown in the report archive.
location: Rotterdam
country: Netherlands
latitude: 51.9225
longitude: 4.4792
date: 2026-12-04T20:15:00Z
status: Unconfirmed
layout: report.njk
permalink: /reports/lights-above-rotterdam/
---

Add only details that are present in the report record.
```
