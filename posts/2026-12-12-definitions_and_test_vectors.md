---
layout: default
title: Definitions And Test Vectors
date: 2026-12-12 12:06:00 +0000
permalink: /posts/definitions_and_test_vectors/
---

# Definitions And Test Vectors

Fuzz 3.0.0 (Mark III) · Final · adopted 2026-12-12

The first part of the technical text of [Fuzz](../fuzz/), with [Fuzz Publishing](../fuzz_publishing/) and [Fuzz Patronage](../fuzz_patronage/): how the text is built and versioned, the words Fuzz takes from Nostr, Bitcoin and files, the Fuzz client, and its test vectors.

## How This Text Is Built

The core of Fuzz is what it adds to Nostr and Bitcoin: one Bitcoin output, the Fuzz output, and three Nostr events, the address record, the publication with its withdrawal, and the patron proof. The conventions, the credit and the publication list (Fuzz Publishing, Publication List), use what Nostr and files already have, and no answer of the core reads one.

| Kind | Event | Its tags | Defined in |
|---|---|---|---|
| 3740 | address record | `bitcoin`, `bip322` | Fuzz Publishing |
| 39741 | publication, addressable | `d`, the file's SHA-256 | Fuzz Publishing |
| 39740 | patron proof, addressable | `d`, the txid | Fuzz Patronage |
| 5 | withdrawal, NIP-09's deletion request | `a`, `k` | Fuzz Publishing |

Each word taken from others means what its source means, and its entry says only which part Fuzz uses; the requirements after an entry are Fuzz's own. Patronage has two senses: a patronage is one payment (Fuzz Patronage, Patronage), and patronage with no article is the practice, as in "a permissionless patronage protocol" in the Abstract of Fuzz.

The key words "MUST", "MUST NOT", "REQUIRED", "SHALL", "SHALL NOT", "SHOULD", "SHOULD NOT", "RECOMMENDED", "NOT RECOMMENDED", "MAY", and "OPTIONAL" in this document are to be interpreted as described in BCP 14 [RFC2119] [RFC8174] when, and only when, they appear in all capitals, as shown here.

Each requirement, and each entry with a heading, names its test vectors, which [test-vectors.md](/posts/fuzz/test-vectors.md) lists and [test-vectors.json](/posts/fuzz/test-vectors.json) holds as data; the SHA-256 of test-vectors.json is `650e813083ccf67b673ec7da9a84273df1bd29cb870a3e73e1e8ba74f8cb5b21`. Where the two differ, test-vectors.json holds.

### Versions
{: #versions}

Mark I and Mark II are the earlier versions of the Fuzz text, named by Mark only, with no number. This text is Mark III. Mark III is adopted as Fuzz 3.0.0 in one act, the main text of Fuzz and this technical text together. After it, each version of the Fuzz text is numbered by its major, minor and patch numbers, such as 3.1.0 or 4.0.0, and "Mark III" stays the short name of Fuzz 3, every version whose major number is 3. A **major version** may change anything but the Fuzz output (Fuzz Patronage, The fuzz output never changes), so it may break Fuzz clients built for an earlier version. A **minor version** is a compatible change: it may add words, rules and test vectors, or correct wording, and it never changes an answer that an earlier version with the same major number defined, whatever a Fuzz client has seen or is asked to build; a change that would waits for the next major version. A **patch version** changes wording only: every definition, rule and test vector says what it said, and none is added or retired. A definition or a requirement is cited by its page and anchor, such as "Definitions And Test Vectors, Deletion request" (`definitions_and_test_vectors/#deletion-request`). An anchor, once published, is never renamed or reused, and neither is the id of a test vector, so "Fuzz Patronage, Names a key" (`fuzz_patronage/#names-a-key`) means one entry in every version. An entry does not move between parts within a major version; a major version may move one, and its old anchor then keeps a line naming the new place. Every page of the Fuzz text carries one status line: "Fuzz" followed by the number and the Mark, its status and the day it was adopted, as "Fuzz 3.0.0 (Mark III) · Final · adopted 2026-12-12"; test-vectors.json's `version` field carries "Fuzz" followed by the number, "Fuzz 3.0.0". Each version, and every change from Mark II with its reason, is logged in [Marks Of Fuzz](../marks_of_fuzz/).

Report an error in the Fuzz text as an issue at <https://github.com/cassius66/cassius66.github.io/issues>.

## Words Taken From Others

### From Nostr

**Key** (NIP-01). A Nostr public key: the 32-byte x-only key of BIP-340, as 64 lowercase hex characters.
{: #key}

#### Event (NIP-01)
{: #event}

A signed statement. It verifies when its id is the SHA-256 of its NIP-01 serialization and its signature is valid for that id under its key. An event that verifies proves itself, wherever a Fuzz client got the copy. No answer reads an `expiration` tag (NIP-40): an expired event still counts.

A Fuzz client MUST NOT read an event that does not verify.

Test vectors: words-event-signature, words-event-id, pub-withdrawal-bad-signature, address-record-nostr-signature-fails, patron-proof-signature-does-not-hold.

**Sign**, said of a Nostr key (NIP-01). The Nostr key signs what an event that verifies under it states, at its created_at, which only the Nostr key chooses; no rule compares a created_at with a clock.
{: #sign-nostr-key}

**Kind** (NIP-01). The number that says what an event is.
{: #kind}

#### Tag (NIP-01)
{: #tag}

A named field of an event: its name, then its value when it has one. A tag with no value is still a tag, and counts wherever a rule asks for exactly one. Of each event, an answer reads only the tags this text reads for its kind: an address record's `bitcoin` and `bip322`, an addressable event's `d` tags, and the `a` tags of a deletion request and of a set. Any other tag, `e`, `i`, `k`, `p` and `expiration` among them, and the content field (NIP-01), changes no answer.

Test vectors: pub-extra-tag-counts, patron-proof-p-tags-never-decide, patron-proof-content-never-decides, lists-private-entries-not-read.

#### Addressable event (NIP-01)
{: #addressable-event}

An event of kind 30000 to 39999, found by its kind, its key and its d, which the Nostr key replaces by signing again. Its d is the value of its first d tag, and the empty string when that tag has no value or there is none, as NIP-33 read it.

Test vector: words-d-empty.

#### Coordinate (NIP-01, NIP-19)
{: #coordinate}

kind:key:d, where an addressable event is found, as in NIP-01's `a` tag. The events one key signs with one kind and one d are the versions at one coordinate, never a version of the Fuzz text (Versions). An `a` tag names a coordinate only when its value, the tag's second string, equals that coordinate character for character.

Test vectors: pub-withdrawal-tag-not-exact, lists-withdrawn-and-unseen.

#### Latest version (NIP-01)
{: #latest-version}

Of the versions of one coordinate seen, the one with the largest created_at, and of two with the same created_at, the one with the lowest event id, as NIP-01 says for replaceable events and NIP-33 said for addressable ones. Where this text reads one version of a coordinate, a Fuzz client MUST read its latest version. Whether a key has signed a publication or a patron proof is read from every version its Nostr key signed (Fuzz Publishing, Publisher; Fuzz Patronage, Patron Proof; Fuzz Publishing, A Publication's Coordinate).

Test vectors: words-latest-later, words-latest-tie, pub-latest-not-a-publication.

**Profile** and **profile name** (NIP-01, kind 0). What a key says about itself, and the name it gives there. No rule reads either.
{: #profile}

**Relay** (NIP-01). A server where events are sent and read. It may refuse or later drop any event, and of an addressable event it may keep only the latest version.
{: #relay}

**Send** (NIP-01). Deliver a signed event to a relay, which NIP-01 calls publishing an event; this text says send, since a publication (Fuzz Publishing, Publication) is one kind of event.
{: #send}

#### Deletion request (NIP-09)
{: #deletion-request}

An event of kind 5 in which a key asks for its own events to be deleted: an `e` tag names one event by id, and an `a` tag names a coordinate. It covers only events the same Nostr key signs. An `a` tag covers the versions of its coordinate whose created_at is at or before the deletion request's created_at: NIP-09's "up to" is read as including the same second. A version whose created_at is later is not covered, so only such a later version ends a withdrawal or a set's deletion. Relays that follow NIP-09 stop answering with what it covers, and keep the deletion request.

A deletion request changes an answer only through its `a` tags, as a withdrawal (Fuzz Publishing, Withdrawal) or as a set's deletion (Fuzz Publishing, Set Deleted). A Fuzz client:

- MUST NOT let an `e` tag change any answer: a deletion request that names a publication, a set, a patron proof or another deletion request only by id does nothing;
- MUST NOT let a deletion request remove an address record from those it reads (Fuzz Publishing, Address Record), or change whether a patron proof counts (Fuzz Patronage, Patron Proof).

Once relays stop answering with an address record or a patron proof, it lives only in copies, and a copy proves itself (Event).

Test vectors: pub-withdraw-same-second, pub-withdrawal-before-version, pub-withdraw-then-publish-again, pub-publish-again-same-second, pub-withdrawal-of-another-key, pub-deletion-by-id, pub-deleting-the-withdrawal, address-record-deletion-of-second, address-record-deletion-of-only-one, patron-proof-deletion-request, lists-set-deleted-by-coordinate, lists-deletion-that-does-not-count.

A deletion request, its id and sig as NIP-01 gives them and each `<...>` a value to fill in. Only its `a` tag can change an answer:

```jsonc
{"kind": 5, "pubkey": "<key>", "created_at": <unix timestamp in seconds>, "content": "",
 "tags": [["a", "<kind>:<key>:<d>"], ["e", "<event id>"], ["k", "<kind>"]]}
```

#### Set (NIP-51)
{: #set}

Here only NIP-51's bookmark set, kind 30003, an addressable list.

Test vector: words-set-other-kind.

### From Bitcoin

A Fuzz client reads one Bitcoin network, and every word below is of that network; the test vectors read mainnet.

**Sats.** The integer unit of Bitcoin amounts. Every amount in this text is in sats.
{: #sats}

**Output.** An amount of sats locked to a script.
{: #output}

**OP_RETURN.** An output whose script starts with the byte 0x6a: it carries data, pays no one and can never be spent.
{: #op-return}

#### Bitcoin address
{: #bitcoin-address}

A Bitcoin address is its script; the string that names it is for display.

A Fuzz client MUST take a string to name a Bitcoin address only when it is a string of the network whose chain it reads and it decodes to a script: a segwit string with that network's human-readable part (bech32 for witness version 0, BIP-173; bech32m for witness versions 1 to 16, BIP-350), or a base58check string with one of that network's two version bytes. Any other string, a tb1 string read on mainnet among them, names no Bitcoin address.

| Network | Segwit human-readable part | P2PKH version byte | P2SH version byte |
|---|---|---|---|
| mainnet | bc | 0x00 (1...) | 0x05 (3...) |
| testnet, signet | tb | 0x6f | 0xc4 |
| regtest | bcrt | 0x6f | 0xc4 |

Test vectors: address-record-case-same-key, address-record-case-mixed, address-record-case-two-keys, address-record-p2tr-in-bech32, address-record-other-network.

**Transaction.** One move of sats from inputs to outputs, named by its txid. Each input spends an earlier output, except the one input of a coinbase transaction.
{: #transaction}

#### Pay and payment
{: #pay}

A transaction pays a Bitcoin address when one of its outputs has that Bitcoin address's script. A payment is all the sats one transaction pays one Bitcoin address, however many outputs carry them.

Test vector: words-payment-two-outputs.

**Wallet.** The software that holds the secrets of Bitcoin addresses, makes their signatures and builds transactions. Who controls a wallet is never recorded.
{: #wallet}

**Sign**, said of a Bitcoin address (BIP-322). The Bitcoin address puts a BIP-322 message signature on a statement, made by the wallet that holds its secret (Fuzz Publishing, The Bitcoin Address Signs: BIP-322). This text reads BIP-322 at version 2.1.0, of 2026-10-23; a later change to BIP-322 changes no answer.
{: #sign-bitcoin-address}

**Broadcast.** Deliver a transaction to Bitcoin nodes. It counts for nothing until the transaction is confirmed.
{: #broadcast}

**Chain tip.** The block given as the newest, by a node or an explorer. Every answer that reads the chain is as of the chain tip.
{: #chain-tip}

#### Best chain and confirmed
{: #best-chain}

**Best chain.** The valid chain of blocks with the most proof of work, as known: the chain tip and each block found from it by prev, the hash of the block before it, which each block's header holds, down to the first block, as a Fuzz client's chain source gives it. A transaction is in a block when the block's transactions hold it. A Fuzz client that proves a transaction in a block by a Merkle branch MUST refuse a branch whose length differs from that of the block's coinbase transaction, since a 64-byte transaction in the block can make a longer branch prove a transaction the block does not hold (CVE-2017-12842).

**Confirmed.** A transaction is confirmed when it is in a block on the best chain. A block off the best chain confirms nothing. In a reorg, another branch becomes the best chain.
{: #confirmed}

Test vectors: words-best-chain, across-before-a-reorg, across-after-a-reorg, patronage-not-confirmed, patronage-off-best-chain.

When its chain source cannot give the chain tip and the path to it, a Fuzz client MUST NOT compute any answer that reads the chain (a publisher's patrons, a patron's publishers, whether a patron proof counts); the answer is `wrong-tip`. Answers from Nostr events alone still stand.

Test vectors: words-wrong-tip-unheld, words-wrong-tip-gap.

### From Files

#### File (Blossom, which calls it a blob)
{: #file}

Its bytes, named by their SHA-256 as 64 lowercase hex characters, so the same bytes have the same name on every server.

A Fuzz client MUST refuse bytes whose SHA-256 is not the file's hash.

Test vector: words-file-whole.

**Embedded metadata.** The fields inside a file's own bytes, in its own format, such as its title and who made it. The file's hash covers them. No rule reads them, and Fuzz checks none of them.
{: #embedded-metadata}

## Fuzz Client
{: #fuzz-client}

A **Fuzz client** is software that gives the answers this text defines from what it has seen, its view, and may build the events and transactions this text defines. Its view is the events it has seen; the transactions it has seen, each with the outputs its inputs spend, each such output as the parent transaction holds it, as the chain source gives it; the blocks it knows; and its chain tip. Every reading answer depends only on the view and on what the question names. Every building answer depends only on the request. Whether bytes offered for a file's hash are the file depends only on those bytes. A Fuzz client may fill its view from one chain source; its answers are right for what that source shows.

Test vectors: across-view-without-address-record, across-view-with-address-record.

Beyond the rules of this text, what a Fuzz client does is its own choice: its economy, what it curates, which publication lists it shows, where it fetches files from, what its screens look like, and how it finds what it reads.

## Conformance And Test Vectors
{: #conformance}

A Fuzz client follows a version of the Fuzz text (Versions) when every answer it gives to a question of that text is the one that text defines, and it meets every MUST and MUST NOT that text says of a Fuzz client. Passing every test vector of that text is the check.

A Fuzz client is not asked a question whose requirement does not bind it:

- one that reads no publication list: `is_publication_list` and `items`;
- one that builds no transaction to pay in a key's name: `builds`;
- for each of the address record, the publication and the patron proof, one that never asks a Nostr key to sign it: `address_record`, `publish` or `claim`;
- one that fetches no file: `is_the_file`.

### The Questions
{: #the-questions}

| Question | Part | Answer | Where |
|---|---|---|---|
| `is_publisher` | reading | is the key a publisher | Fuzz Publishing, Publisher |
| `patrons_of` | reading | every patron of the publisher, with the sats of that patron's patronages, and no one else (an empty object when there is none) | Fuzz Patronage, A Publisher's Patrons And A Patron's Publishers |
| `publishers_of` | reading | every publisher the patron is named for, with the sats, and no one else | Fuzz Patronage, A Publisher's Patrons And A Patron's Publishers |
| `is_withdrawn` | reading | is the publication withdrawn | Fuzz Publishing, Withdrawn |
| `proof_counts` | reading | does the patron proof of that key for that transaction count | Fuzz Patronage, Patron Proof |
| `is_publication_list` | reading | does the set count as a publication list | Fuzz Publishing, Publication List |
| `items` | reading | each publication list's items, in tag order, each repeat kept, compared in order | Fuzz Publishing, Items |
| `stops` | reading | `wrong-tip` when the chain source cannot give the chain tip and the path to it; each chain answer asked (`patrons_of`, `publishers_of`, `proof_counts`) is then `wrong-tip` in place of its value, and every other answer is still asked | Best chain and confirmed |
| `is_the_file` | building | are the bytes offered for a file's hash the file: is their SHA-256 that hash | File |
| `address_record` | building | for a key, a Bitcoin address and that Bitcoin address's signature, the address record a Fuzz client asks the Nostr key to sign | Fuzz Publishing, Address Record |
| `publish` | building | for a file's hash, the event a Fuzz client asks the Nostr key to sign | Fuzz Publishing, Publication |
| `claim` | building | for a txid, the patron proof a Fuzz client asks the Nostr key to sign | Fuzz Patronage, Patron Proof |
| `builds` | building | for a transaction asked for that pays in a key's name, the payments of the transaction the Fuzz client builds and its one Fuzz output naming that key, in any order; change, fee, the Fuzz output's sats and any other OP_RETURN output left out | Fuzz Patronage, Pay In A Key's Name |

`items` is asked only of publication lists.

A test vector is a worked example with the correct answers. It holds one situation, the signed Nostr events, the transactions, the blocks and the chain tip that one Fuzz client has seen and any bytes offered for a file's hash, or a request to build, and the answers the text requires. A Fuzz client passes a test vector when it gives every answer the test vector holds that the Fuzz client is asked. A test vector checks only answers, never how a Fuzz client finds them, and a question it does not list is not asked.
{: #test-vector}

An address record, a publication or a patron proof a Fuzz client asks a Nostr key to sign passes when the text reads it, once signed, as the one asked for; its tags and its content are not compared one for one.

The test vectors are part of the text: they live beside it, as data anyone can read, never in one Fuzz client's own code or at its path or URL, and every definition a question reads, directly or through another definition, and every MUST and MUST NOT the text says of a Fuzz client, has at least one, or the text is not ready to adopt. A minor version or a patch version keeps every earlier test vector with the same answers, and a Fuzz client built for the earlier version passes the new ones on the questions it already knew.

## License

The Fuzz text and its test vectors are dedicated to the public domain under the Unlicense (SPDX: Unlicense).

## References

### Normative

- [RFC2119] RFC 2119, BCP 14: Key words for use in RFCs to Indicate Requirement Levels. <https://rfc-editor.org/rfc/rfc2119>
- [RFC8174] RFC 8174, BCP 14: Ambiguity of Uppercase vs Lowercase in RFC 2119 Key Words. <https://rfc-editor.org/rfc/rfc8174>
- NIP-01, NIP-09, NIP-19, NIP-40 and NIP-51, read at commit bec0fc8 of the NIPs repository. <https://github.com/nostr-protocol/nips/tree/bec0fc8>
- NIP-33, as it stood before NIP-01 took it in, read at commit fe9ed69. <https://github.com/nostr-protocol/nips/blob/fe9ed69/33.md>
- BIP-141, BIP-173, BIP-322 (version 2.1.0), BIP-340, BIP-341, BIP-342 and BIP-350, read at commit 9f3d3bc of the BIPs repository. <https://github.com/bitcoin/bips/tree/9f3d3bc>
- Blossom and its BUDs, read at commit 72ccc5d. <https://github.com/hzrd149/blossom/tree/72ccc5d>
- Bitcoin Core's verifymessage, for Legacy signatures, read at commit c77b42d. <https://github.com/bitcoin/bitcoin/blob/c77b42d/src/rpc/signmessage.cpp>

### Informative

- Fuzz 3.0.0, the main text, at cassius66.com/posts/fuzz/.
- Fuzz Mark I, of 2025-12-12, read at commit 4613296. <https://github.com/cassius66/cassius66.github.io/blob/4613296/_posts/2025-12-12-fuzz.md>
- Fuzz Mark II, of 2026-05-07, read at commit 97e665f. <https://github.com/cassius66/cassius66.github.io/blob/97e665f/_posts/2025-12-12-fuzz.md>
- NIP-98, read at commit bec0fc8 of the NIPs repository. <https://github.com/nostr-protocol/nips/blob/bec0fc8/98.md>
- CVE-2017-12842. <https://cve.org/CVERecord?id=CVE-2017-12842>
