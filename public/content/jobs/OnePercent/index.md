---
date: '2026-07-01'
title: 'Backend Engineer'
company: 'OnePercent Club'
location: 'Bengaluru, Karnataka'
range: 'Jul 2026 - Present'
url: 'https://www.onepercentclub.io/'
---

- **Database redesign:** Replaced a legacy collection and its monthly shards with one MongoDB collection (184M documents) and a user-first index design, cutting indexes from 9 to 2 working ones (about 13 GB versus an estimated 46 GB, roughly 70% less).
- **Analytics platform:** Built an internal analytics database on self-hosted ClickHouse with open-source PeerDB running MongoDB-to-ClickHouse change data capture on one EC2 instance; 46 typed tables rebuilt nightly, with a versioned history archive that survives resyncs and crashes.
- **Verified like production code:** Row counts matched MongoDB exactly across 146 collections through first copy, replays, a crash test and resyncs; thousands of random documents compared field by field; two days of paused changes (about 16M rows) caught up in 8 minutes.
- **Reliability and performance:** Cut daily errors 98.6% (11.3K to 164) and log volume 71%; tracked down an API memory leak (~300 MB/day) introduced by a library upgrade, holding memory near 190 MB, and halved a data service's CPU by lowering its gzip level and trimming unused fields.
