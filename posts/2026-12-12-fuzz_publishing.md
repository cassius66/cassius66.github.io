---
layout: default
title: Fuzz Publishing
date: 2026-12-12 12:05:00 +0000
permalink: /posts/fuzz_publishing/
---

# Fuzz Publishing

Fuzz 3.0.0 (Mark III) · Final · adopted 2026-12-12

The second part of the technical text of [Fuzz](../fuzz/), after [Definitions And Test Vectors](../definitions_and_test_vectors/) and before [Fuzz Patronage](../fuzz_patronage/): the address record, the publication, its withdrawal, the publisher, and the publication list.

The key words "MUST", "MUST NOT", "REQUIRED", "SHALL", "SHALL NOT", "SHOULD", "SHOULD NOT", "RECOMMENDED", "NOT RECOMMENDED", "MAY", and "OPTIONAL" in this document are to be interpreted as described in BCP 14 [RFC2119] [RFC8174] when, and only when, they appear in all capitals, as shown here.

## Address Record
{: #address-record}

In an **address record**, a Nostr key K signs "my Bitcoin address is A", and the Bitcoin address A signs back "A belongs to K", in one event. Both are needed: any key can sign "my Bitcoin address is A" without holding A, but only whoever holds A can sign "A belongs to K". Neither signature alone is an address record; The Event gives its bytes.

### The Bitcoin Address Signs: BIP-322
{: #bip-322-check}

A `bip322` tag holds a prefix, `smp`, `ful` or `pof`, or none, then the signature in base64. A BIP-322 check gives valid at a time and an age (its to_sign transaction's nLockTime and first nSequence, both 0 in a simple signature), inconclusive, or invalid.

| Form | Result | Counts |
|---|---|---|
| simple (`smp`, or no prefix on a Bitcoin address that is not P2PKH) | valid at time 0 and age 0 | yes |
| full (`ful`) | valid at time 0 and age 0 | yes |
| simple or full | valid at a time or an age other than 0 | no |
| simple or full | inconclusive | no |
| simple or full | invalid | no |
| Legacy (no prefix, header 27 to 34), P2PKH only | verifies | yes |
| Legacy on a Bitcoin address that is not P2PKH | (read as simple, and fails) | no |
| proof of funds (`pof`) | any | no |
| BIP-137 segwit headers 35 to 42 | any | no |

A 3... Bitcoin address signs with full, since a simple signature has no room for its script. A Bitcoin address of witness version 2 or above, or a signature that uses a taproot upgrade mechanism (BIP-341, BIP-342), gives inconclusive and never signs. A Bitcoin address that anyone can spend, such as P2A or a bare witness version 1 program that is not 32 bytes long, gives a signature valid at time 0 and age 0 under BIP-322 2.1.0 for any key, and so signs for any key.

A Fuzz client MUST count the Bitcoin address's signature only where the table says yes, and every other form and result as no signature. It MUST run every BIP-322 check in full, and never take BIP-322's optional stop for a script it does not understand. It MUST apply BIP-322's own script rules and no other script flags. A Legacy signature is 65 bytes, its first byte the header; it verifies when the secp256k1 point recovered from it over the "Bitcoin Signed Message:\n" digest of the message, as Bitcoin Core's verifymessage computes it, taken in uncompressed form for headers 27 to 30 and compressed for 31 to 34, has a HASH160 equal to the 20 bytes in the Bitcoin address's script. BIP-322 leaves this check to "the legacy signmessage/verifymessage specification" (BIP-322, Compatibility).

Test vectors: address-record-simple-prefix, address-record-simple-no-prefix, address-record-full-p2sh, address-record-full-p2wsh-multisig, address-record-legacy-p2pkh-compressed, address-record-legacy-p2pkh-uncompressed, address-record-legacy-p2pkh-header-35, address-record-legacy-not-p2pkh, address-record-bip137-segwit-bc1q, address-record-bip137-segwit-3, address-record-unprefixed-witness-3, address-record-proof-of-funds, address-record-full-time-not-zero, address-record-full-age-not-zero, address-record-inconclusive, address-record-taproot-upgrade, address-record-anyone-can-spend.

### The Event
{: #address-record-event}

An address record is an event of the address record kind, 3740, that verifies (Definitions And Test Vectors, Event), with exactly one `bitcoin` tag, whose value names a Bitcoin address (Definitions And Test Vectors, Bitcoin address), and exactly one `bip322` tag, whose signature counts by the BIP-322 check for that Bitcoin address on the message `Fuzz: ` (with its space) followed by the event's key in lowercase hex: 70 ASCII bytes, never the key alone or its 32 bytes. A Fuzz client MUST count any other event of that kind for nothing, and MUST NOT count it among the address records a key's Bitcoin address is read from.

Test vectors: address-record-copied, address-record-nostr-signature-fails, address-record-two-bitcoin-tags, address-record-two-bip322-tags, address-record-invalid-second-does-not-void, across-mark-ii-alone.

The address record kind is regular (NIP-01), so no address record replaces another. No event removes an address record from the address records that a key's Bitcoin address is read from (Definitions And Test Vectors, Deletion request), and an address record counts whatever its created_at.

Test vectors: address-record-deletion-of-second, address-record-deletion-of-only-one.

As a Fuzz client asks the Nostr key to sign it, its id and sig as NIP-01 gives them and each `<...>` a value to fill in:

```jsonc
{"kind": 3740, "pubkey": "<key>", "created_at": <unix timestamp in seconds>, "content": "",
 "tags": [["bitcoin", "<Bitcoin address>"],
          ["bip322", "<the prefix and the signature, by the Bitcoin address over \"Fuzz: \" and key in lowercase hex>"]]}
```

Test vector: address-record-asks.

### One Bitcoin Address Per Key, One Key Per Bitcoin Address
{: #a-keys-bitcoin-address}

A **key's Bitcoin address** is the one its address records name, when they name exactly one and no other key's address record names it. Otherwise the key has none, and is no publisher.

To apply this, a Fuzz client reads every event of the address record kind it can find, not only a publisher's own; one that reads fewer can count patronages that a Fuzz client that has seen more does not.

Test vectors: address-record-two-bitcoin-addresses, address-record-deletion-of-second, address-record-invalid-second-does-not-void, address-record-case-same-key, address-record-two-keys, address-record-two-keys-no-publication, address-record-against-a-void-key, address-record-case-two-keys, address-record-copied, address-record-anyone-can-spend.

A key that needs another Bitcoin address needs a new key. How a key could change its Bitcoin address so that no stranger can is an open question in the Conclusion of Fuzz.

## Publication
{: #publication}

A **publication** is an addressable event in which the Nostr key signs "this file is mine, pay me", naming the file by its hash in its d tag, so its coordinate is kind:key:hash and one key has at most one publication per file.

A publication is an event of the one publication kind, 39741, with exactly one d tag, whose value is 64 lowercase hex characters, read as the SHA-256 of a file (Blossom's form); a Fuzz client needs no file to read a publication. An event of that kind with no d tag, with more than one, or whose d is any other string (upper case, a file's name, a shorter string) is not a publication.

Test vectors: pub-d-not-a-hash, pub-d-tag-count, pub-extra-tag-counts, across-same-file-two-keys, across-mark-ii-alone.

The publication is the latest version of its coordinate that is a publication (Definitions And Test Vectors, Latest version).

Test vectors: pub-withdraw-then-publish-again, pub-version-tie, pub-latest-not-a-publication, words-latest-tie.

A publication as a Fuzz client asks the Nostr key to sign it:

```jsonc
{"kind": 39741, "pubkey": "<key>", "created_at": <unix timestamp in seconds>, "content": "",
 "tags": [["d", "<the file's SHA-256, 64 lowercase hex>"]]}
```

Test vector: pub-publish-one-tag.

## Withdrawal And Withdrawn

### Withdrawal
{: #withdrawal}

A **withdrawal** is a NIP-09 deletion request in which the Nostr key names one of its own publications by its coordinate, in an `a` tag (Definitions And Test Vectors, Deletion request).

A withdrawal's `a` tag names a publication only when it names, as Definitions And Test Vectors, Coordinate, reads an `a` tag, the coordinate of a publication of the same key; an `a` tag naming another key's coordinate covers nothing. One withdrawal may name several publications, one `a` tag each.

Test vectors: pub-one-withdrawal-several, pub-withdrawal-of-another-key, pub-withdrawal-tag-not-exact, pub-deletion-by-id.

A withdrawal as a Fuzz client asks the Nostr key to sign it, with the `k` tag NIP-09 asks for:

```jsonc
{"kind": 5, "pubkey": "<key>", "created_at": <unix timestamp in seconds>, "content": "",
 "tags": [["a", "39741:<key>:<the file's SHA-256>"], ["k", "39741"]]}
```

### Withdrawn
{: #withdrawn}

A publication is **withdrawn** when a withdrawal covers the latest version of its coordinate that is a publication. Which versions a withdrawal covers is under Definitions And Test Vectors, Deletion request.

Test vectors: pub-withdrawn-stays-publisher, pub-withdraw-same-second, pub-withdrawal-before-version, pub-withdraw-then-publish-again, pub-publish-again-same-second, pub-deleting-the-withdrawal.

## Publisher
{: #publisher}

A **publisher** is a key that has a Bitcoin address (A key's Bitcoin address) and has signed at least one publication, withdrawn ones included.

Test vectors: pub-withdrawn-stays-publisher, pub-no-address-record, pub-address-record-after, patronage-not-a-publisher, patronage-all-withdrawn, lists-list-pays-no-one.

## Publication Lists

Reading publication lists is OPTIONAL for a Fuzz client.

### Set Deleted
{: #set-deleted}

A set is **deleted** when its own Nostr key signs a deletion request naming its coordinate in an `a` tag (Definitions And Test Vectors, Coordinate), with a created_at at or after the created_at of its latest version.

Test vectors: lists-set-deleted-by-coordinate, lists-deletion-that-does-not-count.

### The Set At A Coordinate
{: #the-set-at-a-coordinate}

The **set at a coordinate** is its latest version, when that is a set (Definitions And Test Vectors, Set) and the set is not deleted; otherwise there is none. A withdrawn publication is still a publication, but a deleted set is read as nothing.

Test vectors: lists-other-set-kind, words-set-other-kind, lists-set-deleted-by-coordinate, lists-latest-version-replaces.

### A Publication's Coordinate
{: #publication-coordinate}

A coordinate is **a publication's** when a key has signed a publication at it, withdrawn or not.

Test vectors: lists-withdrawn-and-unseen, lists-latest-version-replaces.

### Publication List
{: #publication-list}

A set is a **publication list** when one of its `a` items, its tags named `a`, points at a publication (A Publication's Coordinate), or at a set that is already a publication list, reading the set at that coordinate. Nothing else is a publication list. Take sets that point at each other in a ring, and at no publication list outside it: if none of them points at a publication, none is a publication list, and if one does, every set in the ring is one.

Test vectors: lists-bookmark-set-no-publication, lists-mixed-list, lists-list-of-two-lists, lists-ring-of-two, lists-latest-version-replaces, lists-withdrawn-and-unseen.

An `a` item points at a coordinate only by its value, the tag's second string, as Definitions And Test Vectors, Coordinate, reads it; a relay hint after it changes no answer.

Test vectors: lists-set-deleted-by-coordinate, lists-latest-version-replaces, lists-withdrawn-and-unseen, lists-latest-not-a-publication.

### Items
{: #items}

A publication list's **items** are its `a` items, in tag order, each repeat kept, that point at a publication or at a publication list. A Fuzz client MUST read nothing from a set's content, where NIP-51 keeps a set's private entries. None is ever one of its items.

Test vectors: lists-bookmark-set-no-publication, lists-mixed-list, lists-list-of-two-lists, lists-withdrawn-and-unseen, lists-private-entries-not-read.

A publication list as its Nostr key signs it, its id and sig as NIP-01 gives them and each `<...>` a value to fill in:

```jsonc
{"kind": 30003, "pubkey": "<key>", "created_at": <unix timestamp in seconds>, "content": "",
 "tags": [["d", "<any string the key chooses>"], ["a", "39741:<key>:<file's SHA-256>"]]}
```

### Notes

- The Nostr key that signs a publication list gets nothing from Fuzz for it, even when the list points at publications that many Nostr keys sign.
- Other Nostr software sees a publication list as a bookmark set whose items it may skip, since NIP-51 expects a bookmark set's `a` items to be articles (kind 30023).

## References

### Normative

- [RFC2119] RFC 2119, BCP 14: Key words for use in RFCs to Indicate Requirement Levels. <https://rfc-editor.org/rfc/rfc2119>
- [RFC8174] RFC 8174, BCP 14: Ambiguity of Uppercase vs Lowercase in RFC 2119 Key Words. <https://rfc-editor.org/rfc/rfc8174>
- NIP-01, NIP-09 and NIP-51, read at commit bec0fc8 of the NIPs repository. <https://github.com/nostr-protocol/nips/tree/bec0fc8>
- BIP-322 (version 2.1.0), BIP-341 and BIP-342, read at commit 9f3d3bc of the BIPs repository. <https://github.com/bitcoin/bips/tree/9f3d3bc>
- Bitcoin Core's verifymessage, for Legacy signatures, read at commit c77b42d. <https://github.com/bitcoin/bitcoin/blob/c77b42d/src/rpc/signmessage.cpp>

### Informative

- BIP-137, read at commit 9f3d3bc of the BIPs repository.
- Blossom, read at commit 72ccc5d. <https://github.com/hzrd149/blossom/tree/72ccc5d>
