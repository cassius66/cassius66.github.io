---
layout: default
title: A Python Library For Fuzz
date: 2026-12-12 12:00:00 +0000
permalink: /posts/loudpi_fuzz/
---

# A Python Library For Fuzz

A Python library for [Fuzz 3.0.0](/posts/fuzz/). It reads and writes Fuzz's records on Nostr relays, the Bitcoin chain and Blossom servers, and gives the answers Fuzz defines. It passes all 126 of Fuzz's test vectors.

```bash
pip install loudpi-fuzz
```

```python
from loudpi import fuzz
from loudpi.fuzz.model import terms

client = fuzz.Client(
    chain="signet",
    chain_server=fuzz.Esplora("https://esplora.example/signet/api"),
    read_relays=("wss://relay.example",),
)
publisher = fuzz.key("npub1...")
reading = client.read(publishers=[publisher])
patrons = terms.patrons_of(reading.view, publisher)
```

It never stores, logs, sends or hosts a key. It signs only through a signer or a wallet the caller passes in, and it sends to Bitcoin's main network only with `live=True`.

It is one implementation of Fuzz. Anyone may write another and check it against the same test vectors.
