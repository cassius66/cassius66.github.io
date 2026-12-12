---
layout: default
title: loudpi/fuzz
date: 2026-12-12 12:00:00 +0000
---

# loudpi/fuzz

loudpi/fuzz is a Python library for Fuzz 3.0.0 (cassius66, 2026). It sits between a Fuzz client and the three places Fuzz keeps its data: Nostr relays, the Bitcoin chain and Blossom servers. Through it a Fuzz client creates, reads, changes and deletes Fuzz's records, the address records, the publications and the patronages, and gives the answers Fuzz defines from what it has read. loudpi, a Fuzz client for music, is its first user.

It is one implementation of Fuzz. Fuzz requires of a Fuzz client only its answers, so anyone may write another, in any language, and check it against the same test vectors. No implementation is canonical, this one included.

## Install

```bash
pip install loudpi-fuzz
```

It needs Python 3.14 and stands on two libraries: nostr-sdk for Nostr and bdkpython for Bitcoin. It is imported as `from loudpi import fuzz`.

## An Example

A Fuzz client reads a publisher's patrons on signet, a Bitcoin test network:

```python
from collections.abc import Mapping

from loudpi import fuzz
from loudpi.fuzz.model import terms

client: fuzz.Client = fuzz.Client(
    chain="signet",
    chain_server=fuzz.Esplora("https://esplora.example/signet/api"),
    read_relays=("wss://relay.example",),
    write_relays=("wss://relay.example",),
    user_agent="example/0.1",
)
publisher: fuzz.Key = fuzz.key("npub1...")

reading: fuzz.Reading = client.read(publishers=[publisher])
patrons: Mapping[fuzz.Key, fuzz.Sats] = terms.patrons_of(reading.view, publisher)
```

`patrons` maps each patron's key to the sats paid in that key's name. `reading.missed` says what could not be read in time, so the caller knows what the view lacks. When the best chain could not be read, `terms.patrons_of` raises `fuzz.WrongTipError` and counts nothing.

`fuzz.Client` is synchronous. Each call that reaches Nostr runs its own short event loop and closes it before it returns, so nothing outlives the call.

## Layers

The words of Fuzz build on one another in levels, from what Fuzz takes from Nostr, Bitcoin and files, such as a key and the best chain, up to the publisher, the patronage and the test vectors. The library's import order is the same: a module imports only from its own level and below. Every level but the last is the core, which opens no connection and reads no file. It answers from a view, the events, transactions and blocks a Fuzz client has seen, so two views of the same things give the same answers.

The last level is the only one that talks to relays, the chain server and Blossom. Each of these is a slot that takes an adapter. The chain server's slot takes `fuzz.Esplora(url)` today; other kinds of chain server, such as Electrum or Bitcoin Core, fit the same slot later without changing `fuzz.Client`. The library trusts its one chain server for transactions, spent outputs, the tip and the best chain, and checks only that its first block is the network's.

## Keys

The library never stores, logs, sends or hosts a key. It signs a Nostr event only through a signer, and a Bitcoin message or payment only through a wallet, which the caller passes in for one call and the library drops when the call returns.

A signer may hold the caller's own nsec in the caller's process, for one run, read by that process only. It may instead reach the caller's own signer over Nostr (NIP-46), so the nsec stays on a phone or another machine, read only by that signer. A wallet holds the caller's own wallet key in the caller's process, for one run, read by that process only. A caller who signs elsewhere takes each event as an unsigned draft, and each payment as an unsigned transaction with exactly one Fuzz output, and hands back the signed result.

The library broadcasts what a wallet signed, and on Bitcoin's main network only when the client was made with `live=True`. On every test network it needs no flag.

## Testing

The test kit is inside the library. `loudpi.fuzz.testing.sandbox()` starts Bitcoin Core on regtest, a Bitcoin network that runs on one computer, with a Nostr relay and a Blossom server, all on this machine. Its keys are throwaway keys the sandbox makes, inside the test run on this machine, read by the test run only and gone at exit.

## Versions

The library's version is its own, by semantic versioning (Preston-Werner, 2013), and starts at 0.1.0. One rule ties it to Fuzz, in one direction. A new Fuzz major version forces a new library major, and a new Fuzz minor brings a new library minor. A new library major says nothing about Fuzz. So a Fuzz client that stays below the next library major never receives a new Fuzz major without asking for it.

The library's tests take Fuzz's 126 test vectors, pinned by their file's SHA-256, and count them three ways: passed, failed and not asked. The README has a table of each range of library versions with the Fuzz it speaks, and each release's notes give its three counts.

## References

cassius66. (2026). *Fuzz* (Version 3.0.0, Mark III). cassius66.com.

Preston-Werner, T. (2013). *Semantic versioning 2.0.0*. <https://semver.org/spec/v2.0.0.html>
