---
date: '2026-07-01'
title: 'Backend Engineer'
company: 'OnePercent Club'
location: 'Bengaluru, Karnataka'
range: 'Jul 2026 - Present'
url: 'https://www.onepercentclub.io/'
---

- **Application security:** Led the engineering work to pass CASA, the independent security assessment Google requires for apps that read Gmail data, with 0 failed requirements. Shipped 120+ fixes across 16 repositories, rolled out typed access tokens to 8 services, and migrated 355K user PINs to Argon2id hashing.
- **Database redesign:** Replaced a legacy collection and its monthly shards with one MongoDB collection (184M documents) and a user-first index design, cutting indexes from 9 to 2 working ones (about 13 GB versus an estimated 46 GB, roughly 70% less).
- **Analytics platform:** Built and run a MongoDB-to-ClickHouse change-data-capture pipeline on PeerDB, with 52 typed tables rebuilt nightly over 240M+ bank transactions and a versioned history archive. Recovered from a production outage by re-copying all 240M rows in 56 minutes and repairing the gap it left in the history.
- **Verified like production code:** Row counts matched MongoDB exactly across 146 collections through first copy, replays, a crash test and resyncs; thousands of random documents compared field by field; two days of paused changes (about 16M rows) caught up in 8 minutes.
- **Reliability and performance:** Cut daily errors 98.6% (11.3K to 164) and log volume 71%; tracked down an API memory leak (~300 MB/day) introduced by a library upgrade, holding memory near 190 MB, and halved a data service's CPU by lowering its gzip level and trimming unused fields.
