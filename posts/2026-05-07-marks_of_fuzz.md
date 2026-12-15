---
layout: default
title: Marks Of Fuzz
date: 2026-05-07 00:00:00 +0000
permalink: /posts/marks_of_fuzz/
---

# Marks Of Fuzz

Fuzz 3.0.0 (Mark III) · Final · adopted 2026-12-12

Every revision to the Fuzz text is logged here: the main text, [Fuzz](../fuzz/), and, from Fuzz 3.0.0, its technical text: [Definitions And Test Vectors](../definitions_and_test_vectors/), [Fuzz Publishing](../fuzz_publishing/) and [Fuzz Patronage](../fuzz_patronage/). Mark I to Mark III are named by Mark; from 3.0.0 each version is numbered as Definitions And Test Vectors, Versions, says.

- [`4613296`](https://github.com/cassius66/cassius66.github.io/commit/4613296): 2025-12-12, Mark I
- [`c1b43c5`](https://github.com/cassius66/cassius66.github.io/commit/c1b43c5): 2025-12-12
- [`d4b4a63`](https://github.com/cassius66/cassius66.github.io/commit/d4b4a63): 2025-12-17
- [`f8f8576`](https://github.com/cassius66/cassius66.github.io/commit/f8f8576): 2026-04-29
- [`97e665f`](https://github.com/cassius66/cassius66.github.io/commit/97e665f): 2026-05-07, Mark II
- [`eddeca5`](https://github.com/cassius66/cassius66.github.io/commit/eddeca5): 2026-12-10, Mark III
- [`d0615c1`](https://github.com/cassius66/cassius66.github.io/commit/d0615c1): 2026-12-10
- [`444b78b`](https://github.com/cassius66/cassius66.github.io/commit/444b78b): 2026-12-12, Fuzz 3.0.0 (Mark III), adopted; test-vectors.json SHA-256 `650e813083ccf67b673ec7da9a84273df1bd29cb870a3e73e1e8ba74f8cb5b21`

## Each Mark

### Mark I

Mark I, of 2025-12-12, is the first Fuzz text. It named the three players "publisher", "distributor" and "subscriber", now publisher, Fuzz client and patron.

### Mark II

Mark II, of 2026-05-07, kept Mark I's design in new words: "author", patron and Fuzz client.

### Mark III, Fuzz 3.0.0

Mark III, first published on 2026-12-10, is Fuzz 3.0.0, adopted on 2026-12-12: the main text and the technical text in one act.

## What Changed From Mark II, And Why
{: #what-changed}

Each change says what Mark II, the last public text before this one, said, what Mark III says, and why. Each "Was" quotes Mark II and gives the Mark II section its quoted phrases are from; a single quoted word, one of Mark II's terms, needs none.

1. **Words.** Was: "author", "authorship", "work". Now: publisher, publication and file; who made a file is a credit (Fuzz Publishing, Publisher and Publication; Definitions And Test Vectors, File; and the main text's Publication). Why: one word, one meaning; "author" said who made it and who gets paid at once, and they are often not the same.
2. **The publication.** Was: an addressable event (kind 31339) holding a title, the hash in an `x` tag, a `url` tag, an `address` tag and a free `d`. Now: the publication holds only the file's hash (Fuzz Publishing, Publication). Why: the hash already covers the file's embedded metadata, its title included; one file has one publication per key; a withdrawal names it exactly. Cost: other Nostr software sees a bare event, and relays cannot search by title.
3. **Where the Bitcoin address lives.** Was: an `address` tag in each "authorship" event, signed by the Nostr key alone. Now: the address record (Fuzz Publishing, Address Record). Why: under Mark II any key could list any Bitcoin address as its own; in an address record the Bitcoin address signs a statement naming the key, so no other key can copy it (Fuzz Publishing, Address Record, BIP-322 and The Event).
4. **One Bitcoin address for good.** Was: the Bitcoin address could change when the Nostr key signed the event again. Now: one Bitcoin address per key and one key per Bitcoin address, for good (Fuzz Publishing, A key's Bitcoin address). Why: when a signed-again event replaces the old Bitcoin address, the payments to the old one lose their evidence; there is no known safe way to change a key's Bitcoin address.
5. **Who is paid.** Was: "whoever publishes the event and controls the address" (Media Distribution section), called the "author". Now: the publisher (Fuzz Publishing, Publisher). Why: being paid needs both a publication and one Bitcoin address that belongs to the key alone (Fuzz Publishing, Address Record).
6. **What counts as a patronage.** Was: "all transactions to author's address" with an OP_RETURN starting with "FUZZ", each with its amount and timestamp, giving a "ranked list of patrons" (Proof of Patronage section). Now: a confirmed payment with exactly one Fuzz output, counted net (Fuzz Patronage, Patronage). Why: two Fuzz outputs left unclear which key is the patron (Fuzz Patronage, Names a key); an unconfirmed transaction can be replaced or dropped (Definitions And Test Vectors, Confirmed); sats a transaction spends from the publisher's own Bitcoin address and pays back to it are not a patronage (Fuzz Patronage, Net); how to rank is each Fuzz client's choice (Definitions And Test Vectors, Fuzz Client).
7. **Reading the Fuzz output.** Was: the Fuzz output was "FUZZ" and the patron's 32-byte key, 36 bytes, and a Mark II Fuzz client read any OP_RETURN starting with "FUZZ". Now: the same 36 bytes, as the whole 38-byte script, and nothing else (Fuzz Patronage, Fuzz Output). Why: two Fuzz clients never disagree about it.
8. **Both directions.** Was: "author verification" (Proof of Patronage section) only. Now: a publisher's patrons and a patron's publishers (Fuzz Patronage, The table). Why: a publisher's patrons and a patron's publishers are one table (Fuzz Patronage, Sats between), so any Fuzz client can show either.
9. **Mark II's kind 9740 event.** Was: an optional event (kind 9740), which Mark II called the "patronage event" (What is a Fuzz Client section), signed by the Fuzz client's Nostr key, naming the patron, the "author", an amount and the txid. Now: gone; the only event Fuzz defines for a patron's Nostr key to sign is the patron proof, which holds no amount (Fuzz Patronage, Patron Proof). Why: the chain already holds the transaction and its sats, and an amount the Fuzz client's Nostr key signs is a claim no one needs.
10. **Proving a patron.** Was: "any Nostr event signed by that pubkey" (Proof of Patronage section). Now: the patron proof (Fuzz Patronage, Patron Proof). Why: one signature per transaction, not per publisher, and a stranger's claim never counts.
11. **Withdrawal.** Was: none. Now: the withdrawal, a deletion request by coordinate (Fuzz Publishing, Withdrawal). Why: it behaves as Nostr already does, and a later version ends a withdrawal.
12. **Verbs.** Was: "publish" for sending any event to relays. Now: sign, send and pay (Definitions And Test Vectors, Send). Why: NIP-01 calls sending an event publishing, and a publication here is one kind of event, so Fuzz uses no verb publish.
13. **Files.** Was: a `url` tag as a hint, a fallback to Blossom's BUD-03, and "verify retrieved bytes" (Media Distribution section). Now: the hash alone (Fuzz Publishing, Publication; Definitions And Test Vectors, File), and where to fetch a file is each Fuzz client's choice (Definitions And Test Vectors, Fuzz Client). Why: the hash is enough to find and check a file.
14. **Lists of publications.** Was: none. Now: the publication list, a convention (Fuzz Publishing, Publication List). Why: it lets a key put publications in order with what Nostr already has, with no new event type.
15. **Finding a patron's patronages.** Was: "the new Fuzz client can query for existing history" (Patron Switching section). Now: every patronage is read from the chain (Fuzz Patronage, The table). Why: it says where a patron's patronages are read from, and public explorers index by Bitcoin address, not by OP_RETURN.
16. **The competition line.** Was: "since the patron can verify how much each client passes through", and "patrons with more patronage rank higher with authors" (Solution section). Now: a patron reads the patron's own patronages from the chain (Fuzz Patronage, The table). Why: no byte checks what a Fuzz client pays publishers, or how a publisher ranks.
17. **Sharing.** Was: "publishing an authorship event declares the work open to copy and to redistribution" (Media Distribution section). Now: Fuzz defines no access control. Why: nothing in Fuzz can enforce a license or limit who copies; what a file allows lives in the file, like its title.
18. **Versions and test vectors.** Was: a name, Mark II, and no test vectors. Now: Mark III as Fuzz 3.0.0, numbered versions, anchors never renamed or reused, and test vectors as part of the text (Definitions And Test Vectors, Versions and Test vector). Why: anyone can cite one entry, and check a Fuzz client against worked examples.
19. **Batching.** Was: "batching multiple patrons into one transaction reduces fees further" (Limitations section). Now: one patron per transaction, and any number of publishers (Fuzz Patronage, Names a key and Patronage). Why: two Fuzz outputs leave unclear which key is the patron (Fuzz Patronage, Names a key).

Kept from Mark I and Mark II: the title; the chair and the theorem; the three players (Mark II's "author", now publisher, Mark I's word; patron; Fuzz client); the 36 bytes of Mark I and Mark II, as the exact 38-byte script; the economy as each Fuzz client's own; patronages counted per key, never per file; any wallet may pay, so anyone may pay in anyone's name; nothing to export when a patron changes Fuzz clients; files named by their hash.

## References

- NIP-01, read at commit bec0fc8 of the NIPs repository. <https://github.com/nostr-protocol/nips/tree/bec0fc8>
- BIP-322 (version 2.1.0), read at commit 9f3d3bc of the BIPs repository. <https://github.com/bitcoin/bips/tree/9f3d3bc>
- Blossom and BUD-03, read at commit 72ccc5d. <https://github.com/hzrd149/blossom/tree/72ccc5d>
