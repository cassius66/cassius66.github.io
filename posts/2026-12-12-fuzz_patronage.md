---
layout: default
title: Fuzz Patronage
date: 2026-12-12 12:04:00 +0000
permalink: /posts/fuzz_patronage/
---

# Fuzz Patronage

Fuzz 3.0.0 (Mark III) · Final · adopted 2026-12-12

The third part of the technical text of [Fuzz](../fuzz/), after [Definitions And Test Vectors](../definitions_and_test_vectors/) and [Fuzz Publishing](../fuzz_publishing/): the Fuzz output, the patronage, the patron, a publisher's patrons and a patron's publishers, and the patron proof.

The key words "MUST", "MUST NOT", "REQUIRED", "SHALL", "SHALL NOT", "SHOULD", "SHOULD NOT", "RECOMMENDED", "NOT RECOMMENDED", "MAY", and "OPTIONAL" in this document are to be interpreted as described in BCP 14 [RFC2119] [RFC8174] when, and only when, they appear in all capitals, as shown here.

## Fuzz Output, Patronage, Patron

### Fuzz Output
{: #fuzz-output}

A **Fuzz output** is an output whose script is exactly these 38 bytes, whatever sats the output holds. It names the key in its last 32.

| Bytes | Meaning |
|---|---|
| `6a` | OP_RETURN |
| `24` | a push of the next 36 bytes |
| `46 55 5a 5a` | "FUZZ" |
| `<32 bytes>` | a valid BIP-340 x-only key: BIP-340's lift_x succeeds on it |

Test vectors: patronage-key-not-valid, patronage-invalid-beside-valid, patronage-other-layouts, patronage-fuzz-output-sats.

No later version of the Fuzz text changes the definition of a Fuzz output: an output that it takes as a Fuzz output is one, naming the same key, under every version, whenever it was made. A payment made under Mark I or Mark II is a patronage under Mark III whenever it meets Patronage.
{: #the-fuzz-output-never-changes}

Test vectors: across-mark-ii-alone, across-mark-ii-then-mark-iii.

A transaction **names a key** when, and only when, it holds exactly one Fuzz output: the key that Fuzz output names.
{: #names-a-key}

Test vectors: patronage-two-fuzz-outputs, patronage-same-key-twice, patronage-no-fuzz-output, patronage-invalid-beside-valid, patronage-other-op-return.

### Pay In A Key's Name
{: #pay-in-a-keys-name}

A Fuzz client that builds a transaction to pay in a key's name MUST give it exactly one Fuzz output, naming that key.

Test vector: patronage-builds.

### Patronage
{: #patronage}

The **net** of a transaction to a publisher is what it pays the publisher's Bitcoin address less what it spends from that Bitcoin address, and 0 when that is below 0 or the key has no Bitcoin address. What it pays is the sum of the sats of its outputs whose script is that Bitcoin address's script; what it spends is the sum of the sats of the outputs its inputs spend whose script is the same.
{: #net}

Test vectors: patronage-change-back, patronage-net, patronage-two-outputs-one-publisher, patronage-wallet-not-recorded, across-paid-from-a-strangers-wallet.

A **patronage** is a payment (Definitions And Test Vectors, Pay and payment), in a confirmed (Definitions And Test Vectors, Confirmed) transaction with exactly one Fuzz output, to a publisher's Bitcoin address, counted net, when that net is above zero. A confirmed transaction that names a key holds one patronage for each publisher whose net in it is above zero, and no other.

Test vectors: patronage-not-confirmed, patronage-off-best-chain, patronage-two-publishers, patronage-both-directions, patronage-not-a-publisher, patronage-all-withdrawn, across-mark-ii-then-mark-iii.

### Patron
{: #patron}

The **patron** is the key a patronage's Fuzz output names, never a key read from the transaction's inputs.

Test vectors: patronage-wallet-not-recorded, patronage-own-name, patronage-both-directions, across-paid-from-a-strangers-wallet, across-patron-signs-nothing.

### A Publisher's Patrons And A Patron's Publishers
{: #the-table}

The **sats between** a patron and a publisher are the sum of the nets of every patronage that names that patron and pays that publisher.
{: #sats-between}

A **publisher's patrons** are each patron of that publisher, with the sats between the two, and no other key; a **patron's publishers** are each publisher the patron is named for, with the same sats, and no other key. It is one table, read two ways. Every patronage is in a block on the best chain, which no Fuzz client controls, so a patron can see every patronage in the patron's name, and nothing holds the patron to one Fuzz client.

Test vectors: patronage-one, patronage-two-publishers, patronage-both-directions, across-one-patron-many-publishers, lists-credit-changes-nothing.

## Patron Proof
{: #patron-proof}

A **patron proof** is an event in which a Nostr key signs "this transaction is mine". It counts when that transaction holds at least one patronage naming that key.

A patron proof is an addressable event of the one patron proof kind, 39740, with exactly one d tag, whose value is the txid of the transaction it names as Bitcoin Core and block explorers show it: the double SHA-256 of the transaction without its witness, bytes reversed, in 64 lowercase hex characters. An event of that kind with no d tag, with more than one, or whose d is any other string names no transaction. Its coordinate is kind:key:txid, so each key has one patron proof per transaction, and a later version makes the same claim.

A Fuzz client MUST count a patron proof only for the one transaction it names, and only when:

- its key is the one key that transaction names (Names a key), even when another key is a publisher the transaction pays;
- that transaction holds at least one patronage naming that key, so only a confirmed transaction's patron proof counts.

Test vectors: patron-proof-counts, patron-proof-covers-two-publishers, patron-proof-unconfirmed, patron-proof-confirmed-later, patron-proof-key-not-named, patron-proof-two-fuzz-outputs, patron-proof-not-a-fuzz-output, patron-proof-no-patronage, patron-proof-publisher-void, patron-proof-off-the-best-chain, patron-proof-signature-does-not-hold, patron-proof-one-transaction-only, patron-proof-p-tags-never-decide, patron-proof-created-at-never-decides, patron-proof-d-not-the-txid, patron-proof-content-never-decides.

No definition reads a patron proof's created_at (Definitions And Test Vectors, Sign), so the Nostr key can sign a patron proof any time once the transaction's id is known, before it is broadcast or years later. Before it is confirmed, a wallet can replace a transaction, for example to raise the fee, and others can change the id of a transaction with an input that is not segwit, since the data that unlocks that input is part of the id (BIP-141). The one confirmed is then another transaction, so a patron proof for the first never counts, and the Nostr key signs again for the one confirmed.

A lost patron proof costs nothing: the Nostr key signs it again.

A patron proof as a Fuzz client asks the Nostr key to sign it, its id and sig as NIP-01 gives them and each `<...>` a value to fill in:

```jsonc
{"kind": 39740, "pubkey": "<patron's key>", "created_at": <unix timestamp in seconds>, "content": "",
 "tags": [["d", "<txid, 64 lowercase hex, as explorers show it>"]]}
```

Test vector: patron-proof-asks.

### Notes

- A publisher who rewards patrons can ask for a patron proof; a Fuzz client can show it.
- A patron proof is public, and anyone can send a copy of it again. It proves the claim, not that whoever shows it holds the Nostr key today. A Fuzz client checks that with its own sign-in, such as NIP-98, in which the Nostr key signs a short-lived event for one HTTP request. That sign-in is outside this text.

## References

### Normative

- [RFC2119] RFC 2119, BCP 14: Key words for use in RFCs to Indicate Requirement Levels. <https://rfc-editor.org/rfc/rfc2119>
- [RFC8174] RFC 8174, BCP 14: Ambiguity of Uppercase vs Lowercase in RFC 2119 Key Words. <https://rfc-editor.org/rfc/rfc8174>
- NIP-01, read at commit bec0fc8 of the NIPs repository. <https://github.com/nostr-protocol/nips/tree/bec0fc8>
- BIP-141 and BIP-340, read at commit 9f3d3bc of the BIPs repository. <https://github.com/bitcoin/bips/tree/9f3d3bc>

### Informative

- NIP-98, read at commit bec0fc8 of the NIPs repository. <https://github.com/nostr-protocol/nips/blob/bec0fc8/98.md>
- Fuzz Mark I, of 2025-12-12, read at commit 4613296. <https://github.com/cassius66/cassius66.github.io/blob/4613296/_posts/2025-12-12-fuzz.md>
- Fuzz Mark II, of 2026-05-07, read at commit 97e665f. <https://github.com/cassius66/cassius66.github.io/blob/97e665f/_posts/2025-12-12-fuzz.md>
