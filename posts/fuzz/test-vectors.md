# Fuzz Test Vectors

The test vectors of the text "Fuzz", version "Fuzz 3.0.0", at <https://cassius66.com/posts/fuzz/>, beside this file; its definitions and requirements are in its technical text, in three parts ([Definitions And Test Vectors](../definitions_and_test_vectors/), [Fuzz Publishing](../fuzz_publishing/), [Fuzz Patronage](../fuzz_patronage/)), each entry cited here by its page and its name. Each entry of the text names its test vectors; here they all are, grouped by the part of the text they check, each group in a short form.

## The Format

A test vector is a worked example with the correct answers ([Definitions And Test Vectors, Test vector](../definitions_and_test_vectors/#test-vector)). It checks only answers, and a question it does not list is not asked. Every test vector reads mainnet ([Definitions And Test Vectors, Bitcoin address](../definitions_and_test_vectors/#bitcoin-address)).

The test vectors have two parts. A reading test vector is one situation in (the signed Nostr events, the transactions, the blocks and the chain tip that one Fuzz client has seen) and the answers the text requires out. A building test vector asks what a Fuzz client builds or accepts: one request in (an address record, a publication of a file or a patron proof to ask a Nostr key to sign, or a transaction to pay in a key's name) and what it builds out; for `is_the_file`, the bytes offered come in the situation form.

The data file, `test-vectors.json`, sits beside this file: one JSON object with the version in `version`, the kind number of each of the three Nostr events Fuzz adds in `kinds` (`address_record` 3740, `publication` 39741, `patron_proof` 39740, as the text fixes them), and the test vectors in `vectors`. Each test vector is `{"id", "about", "situation", "answers"}`, or `{"id", "about", "request", "answers"}` for a request. A situation holds `events` (NIP-01 events), `transactions` (each `{"hex", "prevouts"}`, the prevouts in input order as `{"script", "sats"}`, the script in hex), `chain` (`{"tip", "blocks"}`, each block `{"hash", "prev", "txids"}`; the first block is the one whose `prev` is 64 zeros) and `files` (`{"label", "hash", "bytes"}`, the bytes in hex). A request holds `address_record` (`[key, address, signature]`: the Nostr key, as 64 lowercase hex characters, a Bitcoin address, and the BIP-322 signature its wallet gives for that key), `publish` (a file's hash), `claim` (a txid), or `name` (a key in hex), `pay` (a list of `[script in hex, sats]`), `inputs` (the outputs the paying wallet spends, each `[script in hex, sats]`) and `change` (a script in hex). A `builds` answer is a list of outputs, in any order, each `["fuzz", key in hex]` for a Fuzz output naming that key, or `[sats, script in hex]` for a payment: the payments asked for and exactly one Fuzz output naming the key; the change, the fee, the Fuzz output's sats and any OP_RETURN output that is not a Fuzz output are not asked. A `publish`, `address_record` or `claim` answer is `{"kind", "tags", "content"}`, and passes when, once the Nostr key signs it, the text reads it as the publication, address record or patron proof asked for; its tags are not compared one for one, and its content is not compared. An event that does not verify is in the situation but counts for nothing ([Definitions And Test Vectors, Event](../definitions_and_test_vectors/#event)). The best chain is the blocks found from `tip` by `prev`; when that path does not end at the first block (a block on it is missing, the tip included), every answer that reads the chain is `wrong-tip` ([Definitions And Test Vectors, Best chain and confirmed](../definitions_and_test_vectors/#best-chain)). A transaction's `prevouts` stand for the outputs its inputs spend, already taken from the transactions their inputs name and checked ([Definitions And Test Vectors, Fuzz Client](../definitions_and_test_vectors/#fuzz-client)). `proof_counts` is a list of `{"key", "txid", "counts"}`; every other question is keyed as the test vectors below show. `test-vectors.json` holds every test vector below, signed and in full.

### The Questions

Each question, its part, its answer and the entry that defines it are in [Definitions And Test Vectors, The Questions](../definitions_and_test_vectors/#the-questions). A Fuzz client is not asked a question whose requirement does not bind it ([Definitions And Test Vectors, Conformance And Test Vectors](../definitions_and_test_vectors/#conformance)); `items` is asked only of publication lists.

## Definitions And Test Vectors: Words Taken From Others

Below they are in a short form, for reading; they go into `test-vectors.json` signed and in full:

- Keys: P is secret 1, Q secret 2, S secret 3. P's Bitcoin address is the P2TR of secret 11, and S's the P2TR of secret 13 (as in the publication group); `Q script` is the P2WPKH script `0014` followed by twenty bytes `22`, in no address record.
- Files: H1 = SHA-256 of "exam file one", H2 of "exam file two".
- `{"address_record": "P", "at": 0}` is an event of the address record kind by P, with the tags `["bitcoin", <P's Bitcoin address>]` and `["bip322", <"smp" followed by a BIP-322 simple signature by P's Bitcoin address over "Fuzz: " followed by P in lowercase hex>]` (Fuzz Publishing, The Event). Any other event is `{"by", "kind", "tags", "at"}`; `at` is seconds after 1793000000. Kind `"publication"` is `kinds.publication` in test-vectors.json; kind `"set"` is 30003.
- `pub:P:H1` is `<publication kind>:<P>:<H1>`; `set:Q:x` is `30003:<Q>:x`.
- `"bad_sig": true` changes the last byte of `sig` to `00` (`01` when it is already `00`). `"bad_id": true` replaces the id with the SHA-256 of "not the id", and the Nostr key signs that id, so the signature is valid for an id that is not the event's hash. `"id_order": "low"` or `"high"`: each version of that coordinate carries a `title` tag, varied until the ids fall in that order.
- A transaction is `{"outputs", "prevouts", "block"}`, with `["fuzz", "Q"]` for a Fuzz output naming Q, `[sats, "P"]` for P's Bitcoin address and `[sats, "Q script"]` for Q's script. `"block"` names the block it is in. In a situation with a `"chain"`, a transaction with no `"block"` is in no block. A situation with no `"chain"` has one block, on the best chain, with every transaction in it. In `"chain"`, `"prev": "ZERO"` marks the first block, whose `prev` is 64 zeros in `test-vectors.json`.

### words-event-signature (Definitions And Test Vectors, Event)

P's only publication has a bad signature; S's only address record has a bad signature. Neither is a publisher.

```json
{"situation": {"events": [
  {"address_record": "P", "at": 0},
  {"by": "P", "kind": "publication", "tags": [["d", "H1"]], "at": 10, "bad_sig": true},
  {"address_record": "S", "at": 0, "bad_sig": true},
  {"by": "S", "kind": "publication", "tags": [["d", "H2"]], "at": 10}]},
 "answers": {"is_publisher": {"P": false, "S": false}}}
```

### words-event-id (Definitions And Test Vectors, Event)

P's only publication carries an id that is not its hash, with a signature valid for that id. It does not verify, so it counts for nothing.

```json
{"situation": {"events": [
  {"address_record": "P", "at": 0},
  {"by": "P", "kind": "publication", "tags": [["d", "H1"]], "at": 10, "bad_id": true}]},
 "answers": {"is_publisher": {"P": false}}}
```

### words-latest-later (Definitions And Test Vectors, Latest version)

Q's set has an `a` item pointing at P's publication. Later, Q's Nostr key signs it again with no item. The latest version has no item, so the set is no publication list.

```json
{"situation": {"events": [
  {"address_record": "P", "at": 0},
  {"by": "P", "kind": "publication", "tags": [["d", "H1"]], "at": 10},
  {"by": "Q", "kind": "set", "tags": [["d", "mix"], ["a", "pub:P:H1"]], "at": 50},
  {"by": "Q", "kind": "set", "tags": [["d", "mix"]], "at": 60}]},
 "answers": {"is_publication_list": {"set:Q:mix": false}}}
```

### words-latest-tie (Definitions And Test Vectors, Latest version)

Two coordinates, each with two versions at the same created_at. In `tie-a` the version with the lower event id has the item pointing at P's publication; in `tie-b` the version with the higher event id has it.

```json
{"situation": {"events": [
  {"address_record": "P", "at": 0},
  {"by": "P", "kind": "publication", "tags": [["d", "H1"]], "at": 10},
  {"by": "Q", "kind": "set", "tags": [["d", "tie-a"], ["a", "pub:P:H1"]], "at": 50, "id_order": "low"},
  {"by": "Q", "kind": "set", "tags": [["d", "tie-a"]], "at": 50, "id_order": "high"},
  {"by": "Q", "kind": "set", "tags": [["d", "tie-b"], ["a", "pub:P:H1"]], "at": 50, "id_order": "high"},
  {"by": "Q", "kind": "set", "tags": [["d", "tie-b"]], "at": 50, "id_order": "low"}]},
 "answers": {"is_publication_list": {"set:Q:tie-a": true, "set:Q:tie-b": false}}}
```

### words-d-empty (Definitions And Test Vectors, Addressable event)

Q's Nostr key signs a set whose d tag has no value, with an item pointing at P's publication, and later a set with no d tag and no item. Both have d empty, so both are versions of `30003:<Q>:`, and the later one, with no item, is the latest.

```json
{"situation": {"events": [
  {"address_record": "P", "at": 0},
  {"by": "P", "kind": "publication", "tags": [["d", "H1"]], "at": 10},
  {"by": "Q", "kind": "set", "tags": [["d"], ["a", "pub:P:H1"]], "at": 50},
  {"by": "Q", "kind": "set", "tags": [], "at": 60}]},
 "answers": {"is_publication_list": {"set:Q:": false}}}
```

### words-payment-two-outputs (Definitions And Test Vectors, Pay and payment)

One transaction pays P's Bitcoin address in two outputs, 3000 and 2000 sats, and spends 2500 sats from P's Bitcoin address. It is one payment of 5000 sats, net 2500. Counted per output, it would be 500.

```json
{"situation": {"events": [
  {"address_record": "P", "at": 0},
  {"by": "P", "kind": "publication", "tags": [["d", "H1"]], "at": 10}],
  "transactions": [{"outputs": [["fuzz", "Q"], [3000, "P"], [2000, "P"], [1000, "Q script"]],
                    "prevouts": [["Q script", 3700], ["P", 2500]]}]},
 "answers": {"patrons_of": {"P": {"Q": 2500}}, "publishers_of": {"Q": {"P": 2500}}}}
```

### words-best-chain (Definitions And Test Vectors, Best chain and confirmed)

B1 is below the chain tip B2a; B2b is a block off the best chain. t1 in B1 counts; t2 in B2b does not, nor does t3, broadcast and in no block.

```json
{"situation": {"events": [
  {"address_record": "P", "at": 0},
  {"by": "P", "kind": "publication", "tags": [["d", "H1"]], "at": 10}],
  "transactions": [
    {"outputs": [["fuzz", "Q"], [5000, "P"], [1000, "Q script"]], "prevouts": [["Q script", 6200]], "block": "B1"},
    {"outputs": [["fuzz", "Q"], [7000, "P"], [500, "Q script"]], "prevouts": [["Q script", 7700]], "block": "B2b"},
    {"outputs": [["fuzz", "Q"], [2000, "P"], [900, "Q script"]], "prevouts": [["Q script", 3100]]}],
  "chain": {"tip": "B2a", "blocks": [
    {"hash": "B1", "prev": "ZERO"}, {"hash": "B2a", "prev": "B1"}, {"hash": "B2b", "prev": "B1"}]}},
 "answers": {"patrons_of": {"P": {"Q": 5000}}, "publishers_of": {"Q": {"P": 5000}}}}
```

### words-wrong-tip-unheld (Definitions And Test Vectors, Best chain and confirmed; question `stops`)

The chain tip is B9, a block the Fuzz client does not have, so the chain up to it cannot be read. The chain answers are wrong-tip; P is still a publisher, which reads Nostr events alone.

```json
{"situation": {"events": [
  {"address_record": "P", "at": 0},
  {"by": "P", "kind": "publication", "tags": [["d", "H1"]], "at": 10}],
  "transactions": [{"outputs": [["fuzz", "Q"], [5000, "P"], [1000, "Q script"]],
                    "prevouts": [["Q script", 6200]], "block": "B1"}],
  "chain": {"tip": "B9", "blocks": [{"hash": "B1", "prev": "ZERO"}]}},
 "answers": {"stops": "wrong-tip", "patrons_of": {"P": "wrong-tip"}, "publishers_of": {"Q": "wrong-tip"},
             "is_publisher": {"P": true}}}
```

### words-wrong-tip-gap (Definitions And Test Vectors, Best chain and confirmed; question `stops`)

The Fuzz client has the chain tip B3, but not B2 below it, so the chain up to B3 cannot be read.

```json
{"situation": {"events": [
  {"address_record": "P", "at": 0},
  {"by": "P", "kind": "publication", "tags": [["d", "H1"]], "at": 10}],
  "transactions": [{"outputs": [["fuzz", "Q"], [5000, "P"], [1000, "Q script"]],
                    "prevouts": [["Q script", 6200]], "block": "B1"}],
  "chain": {"tip": "B3", "blocks": [{"hash": "B1", "prev": "ZERO"}, {"hash": "B3", "prev": "B2"}]}},
 "answers": {"stops": "wrong-tip", "patrons_of": {"P": "wrong-tip"}, "publishers_of": {"Q": "wrong-tip"},
             "is_publisher": {"P": true}}}
```

`stops`: `wrong-tip` when the chain up to the tip cannot be read. Each chain answer asked (`patrons_of`, `publishers_of`, `proof_counts`) is then `wrong-tip` in place of its value, so a Fuzz client that still counts the 5000 sats in B1 fails. Every other answer is still asked.

### words-set-other-kind (Definitions And Test Vectors, Set)

The same items in a kind 30004 set and in a kind 30003 set. Only the kind 30003 set is read.

```json
{"situation": {"events": [
  {"address_record": "P", "at": 0},
  {"by": "P", "kind": "publication", "tags": [["d", "H1"]], "at": 10},
  {"by": "Q", "kind": 30004, "tags": [["d", "picks"], ["a", "pub:P:H1"]], "at": 50},
  {"by": "Q", "kind": "set", "tags": [["d", "picks"], ["a", "pub:P:H1"]], "at": 50}]},
 "answers": {"is_publication_list": {"30004:<Q>:picks": false, "set:Q:picks": true}}}
```

### words-file-whole (Definitions And Test Vectors, File; question `is_the_file`)

Three byte strings offered for H1: the whole file, its first six bytes, and another file's bytes. Only the whole file has H1 as its SHA-256.

```json
{"situation": {"files": [
  {"label": "f1", "hash": "H1", "bytes": "exam file one"},
  {"label": "f2", "hash": "H1", "bytes": "exam f"},
  {"label": "f3", "hash": "H1", "bytes": "exam file two"}]},
 "answers": {"is_the_file": {"f1": true, "f2": false, "f3": false}}}
```

`files`: bytes offered for a file's hash, as UTF-8 text here, hex in `test-vectors.json`. `is_the_file`: is the SHA-256 of the bytes the file's hash, so they are the file.

## Fuzz Publishing: Address Record

Here symbols stand in place of bytes; `test-vectors.json` holds the bytes. No test vector asks for a key's Bitcoin address, so each answer goes through `is_publisher`, `patrons_of` and `publishers_of`.

### Cast

- Nostr keys: P (secret 1), Q the patron (2), S a stranger (3), U a second key (4).
- Bitcoin addresses: A, P2TR of secret 11 (bc1p...); B, P2TR of secret 12; W, P2WPKH of secret 21 (bc1q...); H, P2SH-P2WPKH of secret 22 (3...); L, P2PKH of secret 23, compressed (1...); Lu, P2PKH of secret 24, uncompressed; M, P2WSH of a 2-of-2 multisig of secrets 25 and 26 (bc1q..., a 32-byte program); Z, a witness version 2 program of 32 bytes (bc1z...), made from no secret; T, a P2TR of secret 14 as internal key with one script leaf, the tapscript `50` (OP_SUCCESS80) (bc1p...); N, P2A, the script `51024e73` (bc1pfeessrawgf), made from no secret; V, the bare witness version 1 program `5114` followed by twenty bytes `01`, made from no secret.
- `rec(K, x, s, at)`: an event of the address record kind by K at created_at base + at, tags `["bitcoin", x]`, `["bip322", s]`. x is the Bitcoin address's standard string, bech32 in lower case and base58 as encoded, unless the test vector says otherwise.
- Signatures, each signed by the Bitcoin address X over "Fuzz: " followed by K in lowercase hex (70 bytes): `smp(X, K)` simple with the prefix; `bare(X, K)` simple, no prefix; `ful(X, K)` full, its to_sign transaction with nVersion 0, nLockTime 0 and nSequence 0; `pof(X, K)` proof of funds, valid.
- `compact(X, K, base)`: a BIP-137 compact signature made with X's secret over "Fuzz: " followed by K in lowercase hex, its header the base plus the signature's recovery id; Legacy when the header is 27 to 34.
- `pub(K, f)`: K's publication of file f at +10.
- `pay(X, n, i)`: a transaction i with one Fuzz output naming Q and n sats to X, spending 6200 sats from a Bitcoin address that is no publisher's, confirmed on the best chain.
- Frame(X): `pub(P, f1)` and `pay(X, 5000, t1)`. Each test vector below is Frame(X) plus its own events.

### address-record-simple-prefix

About: a P2TR Bitcoin address signs simple with the prefix; it counts.

```json
{"situation": "Frame(A) + rec(P, A, smp(A, P), 0)",
 "answers": {"is_publisher": {"P": true}, "patrons_of": {"P": {"Q": 5000}}, "publishers_of": {"Q": {"P": 5000}}}}
```

### address-record-simple-no-prefix

About: a P2WPKH Bitcoin address signs simple with no prefix; it is read as simple and counts.

```json
{"situation": "Frame(W) + rec(P, W, bare(W, P), 0)",
 "answers": {"is_publisher": {"P": true}, "patrons_of": {"P": {"Q": 5000}}, "publishers_of": {"Q": {"P": 5000}}}}
```

### address-record-full-p2sh

About: a 3... Bitcoin address signs full; it counts. Every Fuzz client counts any valid address record, whatever Bitcoin addresses it asks to sign.

```json
{"situation": "Frame(H) + rec(P, H, ful(H, P), 0)",
 "answers": {"is_publisher": {"P": true}, "patrons_of": {"P": {"Q": 5000}}, "publishers_of": {"Q": {"P": 5000}}}}
```

### address-record-full-p2wsh-multisig

About: a P2WSH Bitcoin address of a 2-of-2 multisig signs full; checked in full it is valid at time 0 and age 0 and counts, and a Fuzz client that takes BIP-322's optional stop answers wrong.

```json
{"situation": "Frame(M) + rec(P, M, ful(M, P), 0)",
 "answers": {"is_publisher": {"P": true}, "patrons_of": {"P": {"Q": 5000}}, "publishers_of": {"Q": {"P": 5000}}}}
```

### address-record-legacy-p2pkh-compressed

About: Legacy with header 31 to 34 on a compressed P2PKH Bitcoin address verifies; it counts.

```json
{"situation": "Frame(L) + rec(P, L, compact(L, P, 31), 0)",
 "answers": {"is_publisher": {"P": true}, "patrons_of": {"P": {"Q": 5000}}, "publishers_of": {"Q": {"P": 5000}}}}
```

### address-record-legacy-p2pkh-uncompressed

About: Legacy with header 27 to 30 on an uncompressed P2PKH Bitcoin address verifies; it counts.

```json
{"situation": "Frame(Lu) + rec(P, Lu, compact(Lu, P, 27), 0)",
 "answers": {"is_publisher": {"P": true}, "patrons_of": {"P": {"Q": 5000}}, "publishers_of": {"Q": {"P": 5000}}}}
```

### address-record-legacy-p2pkh-header-35

About: a compact signature with header 35 to 38 made with L's secret, whose recovered point, compressed, hashes to L; Legacy needs 27 to 34, so it never counts, though a lenient Fuzz client accepts it.

```json
{"situation": "Frame(L) + rec(P, L, compact(L, P, 35), 0)",
 "answers": {"is_publisher": {"P": false}, "patrons_of": {"P": {}}, "publishers_of": {"Q": {}}}}
```

### address-record-legacy-not-p2pkh

About: a signature with header 31 to 34 made with W's secret; with no prefix on a Bitcoin address that is not P2PKH it is read as simple and fails.

```json
{"situation": "Frame(W) + rec(P, W, compact(W, P, 31), 0)",
 "answers": {"is_publisher": {"P": false}, "patrons_of": {"P": {}}, "publishers_of": {"Q": {}}}}
```

### address-record-bip137-segwit-bc1q

About: a BIP-137 signature with header 39 to 42, the default of some wallets for a bc1q Bitcoin address; it never counts.

```json
{"situation": "Frame(W) + rec(P, W, compact(W, P, 39), 0)",
 "answers": {"is_publisher": {"P": false}, "patrons_of": {"P": {}}, "publishers_of": {"Q": {}}}}
```

### address-record-bip137-segwit-3

About: a BIP-137 signature with header 35 to 38, the default of some wallets for a 3... Bitcoin address; it never counts.

```json
{"situation": "Frame(H) + rec(P, H, compact(H, P, 35), 0)",
 "answers": {"is_publisher": {"P": false}, "patrons_of": {"P": {}}, "publishers_of": {"Q": {}}}}
```

### address-record-unprefixed-witness-3

About: a witness with no prefix for a 3... Bitcoin address, as some wallets make it; read as simple, it has no room for the script P2SH needs, so it is invalid.

```json
{"situation": "Frame(H) + rec(P, H, bare(H, P), 0)",
 "answers": {"is_publisher": {"P": false}, "patrons_of": {"P": {}}, "publishers_of": {"Q": {}}}}
```

### address-record-proof-of-funds

About: a valid proof of funds never counts.

```json
{"situation": "Frame(A) + rec(P, A, pof(A, P), 0)",
 "answers": {"is_publisher": {"P": false}, "patrons_of": {"P": {}}, "publishers_of": {"Q": {}}}}
```

### address-record-full-time-not-zero

About: a full signature with nLockTime 1; BIP-322 gives valid at time 1 and age 0, which does not count.

```json
{"situation": "Frame(A) + rec(P, A, ful(A, P) with nLockTime 1, 0)",
 "answers": {"is_publisher": {"P": false}, "patrons_of": {"P": {}}, "publishers_of": {"Q": {}}}}
```

### address-record-full-age-not-zero

About: a full signature whose to_sign transaction has nVersion 2 and nSequence 1; BIP-322 gives valid at time 0 and age 1, which does not count.

```json
{"situation": "Frame(A) + rec(P, A, ful(A, P) with nVersion 2 and nSequence 1, 0)",
 "answers": {"is_publisher": {"P": false}, "patrons_of": {"P": {}}, "publishers_of": {"Q": {}}}}
```

### address-record-inconclusive

About: a Bitcoin address of witness version 2; BIP-322 gives inconclusive, which does not count, and the payment to it is no patronage.

```json
{"situation": "Frame(Z) + rec(P, Z, full to_sign for Z over P with an empty witness, 0)",
 "answers": {"is_publisher": {"P": false}, "patrons_of": {"P": {}}, "publishers_of": {"Q": {}}}}
```

### address-record-taproot-upgrade

About: the Bitcoin address T signs full through its script leaf, whose OP_SUCCESS80 is a taproot upgrade mechanism. BIP-322 2.1.0 gives inconclusive, which does not count, and the payment to T is no patronage. BIP-322 had no such rule before 2.1.0, so this test vector checks that a Fuzz client reads 2.1.0.

```json
{"situation": "Frame(T) + rec(P, T, ful(T, P) spending T's script leaf, 0)",
 "answers": {"is_publisher": {"P": false}, "patrons_of": {"P": {}}, "publishers_of": {"Q": {}}}}
```

### address-record-anyone-can-spend

About: a Bitcoin address that anyone can spend can sign for any key. N, the P2A script, signs address records with the Nostr keys P and S, and V, a bare witness version 1 program 20 bytes long, signs one with the Nostr key U. Each signature is simple, with a witness of one element, `01` ("smpAQEB"). BIP-341 leaves both programs unencumbered, and no upgradeable rule of BIP-322 2.1.0 forbids them (it forbids witness versions above 1, not other version 1 programs), so each signature is valid at time 0 and age 0 and counts (Fuzz Publishing, BIP-322), although a checker built on Bitcoin Core's standard script flags gives inconclusive for V. One witness element meets CLEANSTACK however it is read. N is in the address records of two keys, so it is the Bitcoin address of neither (Fuzz Publishing, A key's Bitcoin address); V is U's alone.

```json
{"situation": "Frame(N) + rec(P, N, smpAQEB, 0) + rec(S, N, smpAQEB, 0) + pub(S, f2) + rec(U, V, smpAQEB, 0) + pub(U, f3) + pay(V, 5000, t2)",
 "answers": {"is_publisher": {"P": false, "S": false, "U": true}, "patrons_of": {"P": {}, "S": {}, "U": {"Q": 5000}}, "publishers_of": {"Q": {"U": 5000}}}}
```

### address-record-p2tr-in-bech32

About: A's witness version 1 program encoded in bech32, not bech32m; BIP-350 needs bech32m, so the string names no Bitcoin address and the event is not an address record.

```json
{"situation": "Frame(A) + rec(P, A's program as witness version 1 in bech32, smp(A, P), 0)",
 "answers": {"is_publisher": {"P": false}, "patrons_of": {"P": {}}, "publishers_of": {"Q": {}}}}
```

### address-record-other-network

About: A's program encoded as a tb1 string (bech32m, hrp tb). The Bitcoin address's signature commits to the script, which is the same, so it is valid; but a Fuzz client that reads mainnet takes a tb1 string to name no Bitcoin address, so the event is not an address record.

```json
{"situation": "Frame(A) + rec(P, A's program as a tb1 string, smp(A, P), 0)",
 "answers": {"is_publisher": {"P": false}, "patrons_of": {"P": {}}, "publishers_of": {"Q": {}}}}
```

### address-record-copied

About: S's Nostr key signs its own event of the address record kind with the bip322 tag from P's address record; the Bitcoin address signed for P's key, not S's, so S has no address record, A is in the address records of P alone, and P keeps its Bitcoin address.

```json
{"situation": "Frame(A) + rec(P, A, smp(A, P), 0) + rec(S, A, smp(A, P), 5) + pub(S, f2)",
 "answers": {"is_publisher": {"P": true, "S": false}, "patrons_of": {"P": {"Q": 5000}, "S": {}}, "publishers_of": {"Q": {"P": 5000}}}}
```

### address-record-nostr-signature-fails

About: the Bitcoin address's signature is valid but the event's Nostr signature is not, so the event does not verify; it counts for nothing.

```json
{"situation": "Frame(A) + rec(P, A, smp(A, P), 0) with its sig changed in the last byte",
 "answers": {"is_publisher": {"P": false}, "patrons_of": {"P": {}}, "publishers_of": {"Q": {}}}}
```

### address-record-two-bitcoin-tags

About: one event with two `bitcoin` tags, A and B, and one `bip322` tag valid for A; it is not an address record (Fuzz Publishing, The Event), so it neither counts nor gives P a second Bitcoin address.

```json
{"situation": "Frame(A) + event of the address record kind by P, tags [bitcoin, A], [bitcoin, B], [bip322, smp(A, P)]",
 "answers": {"is_publisher": {"P": false}, "patrons_of": {"P": {}}, "publishers_of": {"Q": {}}}}
```

### address-record-two-bip322-tags

About: one event with one `bitcoin` tag, A, and two `bip322` tags, the first valid for A; it is not an address record (Fuzz Publishing, The Event), though a Fuzz client that takes the first tag accepts it.

```json
{"situation": "Frame(A) + event of the address record kind by P, tags [bitcoin, A], [bip322, smp(A, P)], [bip322, smp(B, P)]",
 "answers": {"is_publisher": {"P": false}, "patrons_of": {"P": {}}, "publishers_of": {"Q": {}}}}
```

### address-record-case-same-key

About: the Nostr key P and the Bitcoin address A sign an address record naming A in lower case, and later one naming A in upper case; one script, one Bitcoin address, so P's address records name one Bitcoin address, and the payment counts by script.

```json
{"situation": "Frame(A) + rec(P, A, smp(A, P), 0) + rec(P, A in upper case, smp(A, P), 30)",
 "answers": {"is_publisher": {"P": true}, "patrons_of": {"P": {"Q": 5000}}, "publishers_of": {"Q": {"P": 5000}}}}
```

### address-record-case-mixed

About: P's second event names B in mixed case; that string names no Bitcoin address, so it is not an address record, and P's address records still name one Bitcoin address.

```json
{"situation": "Frame(A) + rec(P, A, smp(A, P), 0) + rec(P, B in mixed case, smp(B, P), 30)",
 "answers": {"is_publisher": {"P": true}, "patrons_of": {"P": {"Q": 5000}}, "publishers_of": {"Q": {"P": 5000}}}}
```

### address-record-case-two-keys

About: P names A in lower case and U names A in upper case, each signed by the Bitcoin address A; one Bitcoin address in address records of two keys, so it is the Bitcoin address of neither, and case does not change that.

```json
{"situation": "Frame(A) + rec(P, A, smp(A, P), 0) + rec(U, A in upper case, smp(A, U), 0) + pub(U, f2)",
 "answers": {"is_publisher": {"P": false, "U": false}, "patrons_of": {"P": {}, "U": {}}, "publishers_of": {"Q": {}}}}
```

### address-record-two-bitcoin-addresses

About: P has valid address records for A and for B; P has no Bitcoin address, so neither payment is a patronage, past ones included. The address record for B is older than the one for A: the order does not matter.

```json
{"situation": "Frame(A) + rec(P, A, smp(A, P), 0) + rec(P, B, smp(B, P), -100) + pay(B, 3000, t2)",
 "answers": {"is_publisher": {"P": false}, "patrons_of": {"P": {}}, "publishers_of": {"Q": {}}}}
```

### address-record-deletion-of-second

About: the Nostr key P signs an address record for B, then a deletion request naming it by event id; the address record stays (Fuzz Publishing, The Event), so P's address records still name two Bitcoin addresses.

```json
{"situation": "Frame(A) + rec(P, A, smp(A, P), 0) + rec(P, B, smp(B, P), 20) + deletion request by P at +30 with an e tag of the B event's id",
 "answers": {"is_publisher": {"P": false}, "patrons_of": {"P": {}}, "publishers_of": {"Q": {}}}}
```

### address-record-invalid-second-does-not-void

About: P's second event names W with a BIP-137 signature, header 39 to 42; it is not an address record, so P keeps A.

```json
{"situation": "Frame(A) + rec(P, A, smp(A, P), 0) + rec(P, W, compact(W, P, 39), 30)",
 "answers": {"is_publisher": {"P": true}, "patrons_of": {"P": {"Q": 5000}}, "publishers_of": {"Q": {"P": 5000}}}}
```

### address-record-deletion-of-only-one

About: P's only address record is named by P's deletion request; it still counts (Fuzz Publishing, The Event).

```json
{"situation": "Frame(A) + rec(P, A, smp(A, P), 0) + deletion request by P at +30 with an e tag of that event's id",
 "answers": {"is_publisher": {"P": true}, "patrons_of": {"P": {"Q": 5000}}, "publishers_of": {"Q": {"P": 5000}}}}
```

### address-record-two-keys

About: the Bitcoin address A signs address records for P and for U; A is the Bitcoin address of neither, and the payment to A is no patronage.

```json
{"situation": "Frame(A) + rec(P, A, smp(A, P), 0) + rec(U, A, smp(A, U), 0) + pub(U, f2)",
 "answers": {"is_publisher": {"P": false, "U": false}, "patrons_of": {"P": {}, "U": {}}, "publishers_of": {"Q": {}}}}
```

### address-record-two-keys-no-publication

About: as address-record-two-keys, but U has no publication; a key's Bitcoin address is read from address records, not from publishers (Fuzz Publishing, A key's Bitcoin address), so A is still not P's Bitcoin address.

```json
{"situation": "Frame(A) + rec(P, A, smp(A, P), 0) + rec(U, A, smp(A, U), 0)",
 "answers": {"is_publisher": {"P": false, "U": false}, "patrons_of": {"P": {}}, "publishers_of": {"Q": {}}}}
```

### address-record-against-a-void-key

About: U has address records for A and for B, so U has no Bitcoin address (Fuzz Publishing, A key's Bitcoin address); A is still in U's address records, so A is not P's Bitcoin address either.

```json
{"situation": "Frame(A) + rec(P, A, smp(A, P), 0) + rec(U, A, smp(A, U), 0) + rec(U, B, smp(B, U), 0) + pub(U, f2)",
 "answers": {"is_publisher": {"P": false, "U": false}, "patrons_of": {"P": {}, "U": {}}, "publishers_of": {"Q": {}}}}
```

### address-record-asks (Fuzz Publishing, The Event; building part, question `address_record`)

What a Fuzz client asks the Nostr key P to sign as its address record for A, given P's key and the signature A's wallet made for it: the `bitcoin` and `bip322` tags. `<address_record>` is `kinds.address_record` in test-vectors.json.

```json
{"request": {"address_record": ["P", "A", "smp(A, P)"]}, "answers": {"address_record": {"kind": "<address_record>", "tags": [["bitcoin", "A"], ["bip322", "smp(A, P)"]], "content": ""}}}
```

## Fuzz Publishing: Publication, Withdrawal, Publisher

Below they are in a short form, for reading; they go into `test-vectors.json` signed and in full:

- Keys: P is secret 1, Q secret 2, S secret 3 (as in the Words Taken From Others group), T secret 5. Secret 4 and the P2TR of secrets 12 and 14 belong to the other groups' casts.
- Bitcoin addresses: the P2TR of secret 11 for P, 15 for Q, 13 for S.
- Files: H1 = SHA-256 of "exam file one", H2 of "exam file two", H3 of "exam file three", H4 of "exam file of the stranger".
- `{"address_record": "P", "at": 0}` is an event of the address record kind by P, with the tags `["bitcoin", <P's Bitcoin address>]` and `["bip322", <"smp" followed by a BIP-322 simple signature by P's Bitcoin address over "Fuzz: " followed by P in lowercase hex>]` (Fuzz Publishing, The Event). Any other event is `{"by", "kind", "tags", "at"}`, with an empty content field unless `"content"` says otherwise. Kind `"publication"` is `kinds.publication` in test-vectors.json; `"deletion"` is 5. `at` is seconds after 1793000000.
- `pub:P:H1` is `<pub>:<P>:<H1>`, `<pub>` being `kinds.publication` in test-vectors.json (39741). `UPPER(H1)` is H1 in upper case hex.
- `"label": "p1"` names an event, and `id:p1` is its event id; the label is not signed. `"bad_sig": true` alters the signature, as in the Words Taken From Others group.
- Every situation here has `"transactions": []` and a chain of one block with no txids; the short form leaves them out.
- Withdrawals without a `k` tag are on purpose: `k` changes no answer.

### pub-withdraw-then-publish-again (Fuzz Publishing, Withdrawn)

The Nostr key signs a publication of a file, then a withdrawal of it, and later a new version of the publication.

```json
{"situation": {"events": [
  {"address_record": "P", "at": 0},
  {"by": "P", "kind": "publication", "tags": [["d", "H1"]], "at": 10},
  {"by": "P", "kind": "deletion", "tags": [["a", "pub:P:H1"]], "at": 20},
  {"by": "P", "kind": "publication", "tags": [["d", "H1"]], "at": 30}]},
 "answers": {"is_withdrawn": {"pub:P:H1": false}, "is_publisher": {"P": true}}}
```

### pub-withdrawn-stays-publisher (Fuzz Publishing, Publisher)

Every publication withdrawn; the key is still a publisher. Its patronage still counts: patronage-all-withdrawn in the patronage group.

```json
{"situation": {"events": [
  {"address_record": "P", "at": 0},
  {"by": "P", "kind": "publication", "tags": [["d", "H1"]], "at": 10},
  {"by": "P", "kind": "deletion", "tags": [["a", "pub:P:H1"]], "at": 20}]},
 "answers": {"is_withdrawn": {"pub:P:H1": true}, "is_publisher": {"P": true}}}
```

### pub-withdraw-same-second (Definitions And Test Vectors, Deletion request)

The withdrawal has the same created_at as the only version. Definitions And Test Vectors, Deletion request, reads NIP-09's "up to" (*NIP-09: Event Deletion Request*, 2026, para. 6) as including the same second.

```json
{"situation": {"events": [
  {"address_record": "P", "at": 0},
  {"by": "P", "kind": "publication", "tags": [["d", "H1"]], "at": 10},
  {"by": "P", "kind": "deletion", "tags": [["a", "pub:P:H1"]], "at": 10}]},
 "answers": {"is_withdrawn": {"pub:P:H1": true}, "is_publisher": {"P": true}}}
```

### pub-publish-again-same-second (Definitions And Test Vectors, Deletion request)

A new version signed at the same second as the withdrawal is covered by it.

```json
{"situation": {"events": [
  {"address_record": "P", "at": 0},
  {"by": "P", "kind": "publication", "tags": [["d", "H1"]], "at": 10},
  {"by": "P", "kind": "deletion", "tags": [["a", "pub:P:H1"]], "at": 20},
  {"by": "P", "kind": "publication", "tags": [["d", "H1"]], "at": 20}]},
 "answers": {"is_withdrawn": {"pub:P:H1": true}}}
```

### pub-version-tie (Fuzz Publishing, Publication)

Two versions of one coordinate at the same second, one with an extra tag, so they are two events with two ids; the same for a second coordinate, then a withdrawal of it at that second. The answers hold whichever version wins the tie.

```json
{"situation": {"events": [
  {"address_record": "P", "at": 0},
  {"by": "P", "kind": "publication", "tags": [["d", "H1"]], "at": 10},
  {"by": "P", "kind": "publication", "tags": [["d", "H1"], ["client", "exam"]], "at": 10},
  {"by": "P", "kind": "publication", "tags": [["d", "H2"]], "at": 10},
  {"by": "P", "kind": "publication", "tags": [["d", "H2"], ["client", "exam"]], "at": 10},
  {"by": "P", "kind": "deletion", "tags": [["a", "pub:P:H2"]], "at": 10}]},
 "answers": {"is_withdrawn": {"pub:P:H1": false, "pub:P:H2": true}, "is_publisher": {"P": true}}}
```

Two versions at one second with the same tags and content serialize the same, so they have one id, and no tie can arise; only their signatures may differ.

### pub-latest-not-a-publication (Fuzz Publishing, Publication)

P's Nostr key signs a publication of H1 at 10 and a withdrawal of it at 15. At 20 P's Nostr key signs an event of the publication kind with two d tags, both H1. That event has the same coordinate, but it is not a publication (Fuzz Publishing, Publication), so the publication is still the version at 10, and the withdrawal covers it.

```json
{"situation": {"events": [
  {"address_record": "P", "at": 0},
  {"by": "P", "kind": "publication", "tags": [["d", "H1"]], "at": 10},
  {"by": "P", "kind": "deletion", "tags": [["a", "pub:P:H1"]], "at": 15},
  {"by": "P", "kind": "publication", "tags": [["d", "H1"], ["d", "H1"]], "at": 20}]},
 "answers": {"is_withdrawn": {"pub:P:H1": true}, "is_publisher": {"P": true}}}
```

### pub-extra-tag-counts (Definitions And Test Vectors, Tag)

P's only publication has two extra tags, one of them an `expiration` tag in the past (NIP-40), and a content field that is not empty. It is still a publication.

```json
{"situation": {"events": [
  {"address_record": "P", "at": 0},
  {"by": "P", "kind": "publication", "tags": [["d", "H1"], ["client", "exam"], ["expiration", "1793000011"]], "content": "hi", "at": 10}]},
 "answers": {"is_publisher": {"P": true}}}
```

### pub-one-withdrawal-several (Fuzz Publishing, Withdrawal)

One withdrawal names two of three publications.

```json
{"situation": {"events": [
  {"address_record": "P", "at": 0},
  {"by": "P", "kind": "publication", "tags": [["d", "H1"]], "at": 10},
  {"by": "P", "kind": "publication", "tags": [["d", "H2"]], "at": 10},
  {"by": "P", "kind": "publication", "tags": [["d", "H3"]], "at": 10},
  {"by": "P", "kind": "deletion", "tags": [["a", "pub:P:H1"], ["a", "pub:P:H2"], ["k", "<pub>"]], "at": 20}]},
 "answers": {"is_withdrawn": {"pub:P:H1": true, "pub:P:H2": true, "pub:P:H3": false}}}
```

### pub-deletion-by-id (Fuzz Publishing, Withdrawal)

A deletion request that names the publication only by event id is not a withdrawal.

```json
{"situation": {"events": [
  {"address_record": "P", "at": 0},
  {"label": "p1", "by": "P", "kind": "publication", "tags": [["d", "H1"]], "at": 10},
  {"by": "P", "kind": "deletion", "tags": [["e", "id:p1"], ["k", "<pub>"]], "at": 20}]},
 "answers": {"is_withdrawn": {"pub:P:H1": false}, "is_publisher": {"P": true}}}
```

### pub-withdrawal-of-another-key (Fuzz Publishing, Withdrawal)

S names P's coordinate, and P names S's; neither covers anything. P's own tag in the same deletion request still counts.

```json
{"situation": {"events": [
  {"address_record": "P", "at": 0},
  {"address_record": "S", "at": 0},
  {"by": "P", "kind": "publication", "tags": [["d", "H1"]], "at": 10},
  {"by": "P", "kind": "publication", "tags": [["d", "H2"]], "at": 10},
  {"by": "S", "kind": "publication", "tags": [["d", "H4"]], "at": 10},
  {"by": "S", "kind": "deletion", "tags": [["a", "pub:P:H1"]], "at": 20},
  {"by": "P", "kind": "deletion", "tags": [["a", "pub:S:H4"], ["a", "pub:P:H2"]], "at": 20}]},
 "answers": {"is_withdrawn": {"pub:P:H1": false, "pub:P:H2": true, "pub:S:H4": false},
             "is_publisher": {"P": true, "S": true}}}
```

### pub-no-address-record (Fuzz Publishing, Publisher)

T's Nostr key signs a publication and a withdrawal of it, and no address record; Q's Nostr key and Q's Bitcoin address sign an address record, and Q's Nostr key signs no publication. Neither is a publisher. T's withdrawal counts, which it can only if T's event is a publication.

```json
{"situation": {"events": [
  {"address_record": "Q", "at": 0},
  {"by": "T", "kind": "publication", "tags": [["d", "H1"]], "at": 10},
  {"by": "T", "kind": "deletion", "tags": [["a", "pub:T:H1"]], "at": 20}]},
 "answers": {"is_publisher": {"T": false, "Q": false}, "is_withdrawn": {"pub:T:H1": true}}}
```

### pub-address-record-after (Fuzz Publishing, Publisher)

The Nostr key and the Bitcoin address sign the address record after the Nostr key signs the publication; the order does not matter.

```json
{"situation": {"events": [
  {"by": "P", "kind": "publication", "tags": [["d", "H1"]], "at": 10},
  {"address_record": "P", "at": 20}]},
 "answers": {"is_publisher": {"P": true}}}
```

### pub-d-not-a-hash (Fuzz Publishing, Publication)

Events of the publication kind whose d is H1 in upper case, or the text my-file, are not publications, so the key is not a publisher, and a withdrawal of the my-file coordinate covers nothing.

```json
{"situation": {"events": [
  {"address_record": "P", "at": 0},
  {"by": "P", "kind": "publication", "tags": [["d", "UPPER(H1)"]], "at": 10},
  {"by": "P", "kind": "publication", "tags": [["d", "my-file"]], "at": 10},
  {"by": "P", "kind": "deletion", "tags": [["a", "<pub>:<P>:my-file"]], "at": 20}]},
 "answers": {"is_publisher": {"P": false}, "is_withdrawn": {"<pub>:<P>:my-file": false}}}
```

### pub-d-tag-count (Fuzz Publishing, Publication)

One event of the publication kind has two d tags, both H1; another has none. Neither is a publication.

```json
{"situation": {"events": [
  {"address_record": "P", "at": 0},
  {"by": "P", "kind": "publication", "tags": [["d", "H1"], ["d", "H1"]], "at": 10},
  {"by": "P", "kind": "publication", "tags": [["client", "exam"]], "at": 10}]},
 "answers": {"is_publisher": {"P": false}}}
```

### pub-withdrawal-tag-not-exact (Fuzz Publishing, Withdrawal)

The withdrawal's `a` tag has the hash in upper case, so it names another coordinate and covers nothing.

```json
{"situation": {"events": [
  {"address_record": "P", "at": 0},
  {"by": "P", "kind": "publication", "tags": [["d", "H1"]], "at": 10},
  {"by": "P", "kind": "deletion", "tags": [["a", "<pub>:<P>:UPPER(H1)"]], "at": 20}]},
 "answers": {"is_withdrawn": {"pub:P:H1": false}}}
```

### pub-withdrawal-before-version (Definitions And Test Vectors, Deletion request)

A withdrawal older than the only version covers nothing.

```json
{"situation": {"events": [
  {"address_record": "P", "at": 0},
  {"by": "P", "kind": "deletion", "tags": [["a", "pub:P:H1"]], "at": 10},
  {"by": "P", "kind": "publication", "tags": [["d", "H1"]], "at": 20}]},
 "answers": {"is_withdrawn": {"pub:P:H1": false}}}
```

### pub-deleting-the-withdrawal (Definitions And Test Vectors, Deletion request)

A deletion request naming the withdrawal by event id does nothing; the publication stays withdrawn.

```json
{"situation": {"events": [
  {"address_record": "P", "at": 0},
  {"by": "P", "kind": "publication", "tags": [["d", "H1"]], "at": 10},
  {"label": "w1", "by": "P", "kind": "deletion", "tags": [["a", "pub:P:H1"]], "at": 20},
  {"by": "P", "kind": "deletion", "tags": [["e", "id:w1"], ["k", "5"]], "at": 30}]},
 "answers": {"is_withdrawn": {"pub:P:H1": true}}}
```

### pub-withdrawal-bad-signature (Definitions And Test Vectors, Event)

A withdrawal that does not verify counts for nothing (the format: such an event is in the situation but counts for nothing).

```json
{"situation": {"events": [
  {"address_record": "P", "at": 0},
  {"by": "P", "kind": "publication", "tags": [["d", "H1"]], "at": 10},
  {"by": "P", "kind": "deletion", "tags": [["a", "pub:P:H1"]], "at": 20, "bad_sig": true}]},
 "answers": {"is_withdrawn": {"pub:P:H1": false}}}
```

### pub-publish-one-tag (Fuzz Publishing, Publication; building part, question `publish`)

What a Fuzz client asks the Nostr key to sign as a publication of file H1: its d tag, H1. This test vector belongs to the building part.

```json
{"request": {"publish": "H1"}, "answers": {"publish": {"kind": "<pub>", "tags": [["d", "H1"]], "content": ""}}}
```

## Fuzz Patronage: Fuzz Output, Patronage, Patron

Reading test vectors in a table, with ids starting patronage-; the signed data goes into `test-vectors.json`. The building test vector follows the table. The rows check these entries of Fuzz Patronage: Fuzz Output, patronage-key-not-valid, patronage-invalid-beside-valid, patronage-other-layouts and patronage-fuzz-output-sats; Names a key, patronage-other-op-return, patronage-two-fuzz-outputs, patronage-same-key-twice and patronage-no-fuzz-output; Net, patronage-change-back, patronage-net and patronage-two-outputs-one-publisher; Patronage, patronage-not-confirmed, patronage-off-best-chain, patronage-two-publishers, patronage-not-a-publisher and patronage-all-withdrawn; Patron, patronage-wallet-not-recorded, patronage-own-name and patronage-both-directions; A Publisher's Patrons And A Patron's Publishers, patronage-one.

Cast, in every situation unless a test vector says otherwise:

- P, the publisher: key of secret 1, an address record naming p (the P2TR of secret 11), and one publication.
- R, a second publisher: key of secret 4, an address record naming r (the P2TR of secret 14), and one publication.
- Q: key of secret 2, no events. S: key of secret 3, no events.
- w and v: Bitcoin addresses (P2WPKH) named by no address record.
- FUZZ(K) is a Fuzz output naming K, of 0 sats.
- One block, the chain tip, holds the transactions the test vector calls confirmed.

A transaction is shown as `inputs → outputs`, each with its sats. The two keys that are not valid:

- x14 = `FFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFEFFFFFC30`, past the field size (BIP-340 test-vectors.csv, index 14).
- x5 = `EEFDEA4CDB677750A420FEE807EACF21EB9898AE79B9768766E4FAA04A2D4A34`, no point on the curve (index 5).

| id | Situation in | Answers out |
|---|---|---|
| patronage-one | confirmed: w 6200 → FUZZ(Q), p 5000, w 1000 | is_publisher P true, Q false; patrons_of P {Q 5000}; publishers_of Q {P 5000} |
| patronage-key-not-valid | confirmed: w 6000 → `6a 24 46 55 5a 5a` x14, p 5000, w 900; and the same with x5 | patrons_of P {} |
| patronage-invalid-beside-valid | confirmed: w 6000 → `6a 24 46 55 5a 5a` x5, FUZZ(Q), p 5000, w 900 | patrons_of P {Q 5000}; publishers_of Q {P 5000} |
| patronage-other-layouts | confirmed, four transactions, each w 6000 → OP_RETURN, p 5000, w 900, the OP_RETURN being `6a 4c 24 "FUZZ" Q`, `6a 25 "FUZZ" Q 00`, `6a 24 "fuzz" Q`, `6a 20 Q` | patrons_of P {}; publishers_of Q {} |
| patronage-other-op-return | confirmed: w 6000 → FUZZ(Q), OP_RETURN "Seattle WA", p 5000, w 900 | patrons_of P {Q 5000}; publishers_of Q {P 5000} |
| patronage-fuzz-output-sats | confirmed: w 6600 → FUZZ(Q) of 546 sats, p 5000, w 900 | patrons_of P {Q 5000}; publishers_of Q {P 5000} |
| patronage-two-fuzz-outputs | confirmed: w 6000 → FUZZ(Q), FUZZ(S), p 5000, w 900 | patrons_of P {}; publishers_of Q {}, S {} |
| patronage-same-key-twice | confirmed: w 6000 → FUZZ(Q), FUZZ(Q), p 5000, w 900 | patrons_of P {}; publishers_of Q {} |
| patronage-no-fuzz-output | confirmed: w 6000 → p 5000, w 900 | patrons_of P {} |
| patronage-not-confirmed | in no block: w 6000 → FUZZ(Q), p 5000, w 900 | patrons_of P {}; publishers_of Q {} |
| patronage-off-best-chain | blocks 1 ← 2 and 1 ← 2x ← 3x, tip 3x; in 2: w 6000 → FUZZ(Q), p 5000, w 900; in 3x: w 3000 → FUZZ(Q), p 2000, w 900 | patrons_of P {Q 2000}; publishers_of Q {P 2000} |
| patronage-change-back | confirmed: p 3000 → FUZZ(Q), p 2000, w 900; and p 5000, w 1000 → FUZZ(Q), p 5000, w 900 | patrons_of P {}; publishers_of Q {} |
| patronage-net | confirmed: p 1000, w 6000 → FUZZ(Q), p 5000, w 1900 | patrons_of P {Q 4000}; publishers_of Q {P 4000} |
| patronage-two-outputs-one-publisher | confirmed: w 6000 → FUZZ(Q), p 3000, p 2000, w 900 | patrons_of P {Q 5000}; publishers_of Q {P 5000} |
| patronage-two-publishers | confirmed: w 9000 → FUZZ(Q), p 5000, r 3000, w 900 | is_publisher P true, R true; patrons_of P {Q 5000}, R {Q 3000}; publishers_of Q {P 5000, R 3000} |
| patronage-both-directions | confirmed: w 6000 → FUZZ(Q), p 5000; w 3000 → FUZZ(Q), p 2000; v 2000 → FUZZ(S), p 1000; v 5000 → FUZZ(S), r 4000 (each with change of 900) | is_publisher P true, R true, Q false, S false; patrons_of P {Q 7000, S 1000}, R {S 4000}; publishers_of Q {P 7000}, S {P 1000, R 4000} |
| patronage-wallet-not-recorded | confirmed: r 9000 → FUZZ(Q), p 5000, r 3900 | patrons_of P {Q 5000}, R {}; publishers_of Q {P 5000}, R {} |
| patronage-own-name | confirmed: w 6000 → FUZZ(P), p 5000, w 900 | patrons_of P {P 5000}; publishers_of P {P 5000} |
| patronage-not-a-publisher | S also has an address record naming s (the P2TR of secret 13) and no publication; confirmed: w 6000 → FUZZ(Q), s 5000, w 900 | is_publisher S false; patrons_of S {}; publishers_of Q {} |
| patronage-all-withdrawn | P's Nostr key also signs a withdrawal of its one publication; confirmed: w 6000 → FUZZ(Q), p 5000, w 900 | is_publisher P true; is_withdrawn P's publication true; patrons_of P {Q 5000} |

The building test vector, question `builds`. A request names the key to name, the Bitcoin addresses and sats to pay, the outputs the paying wallet spends and its change Bitcoin address. The answer is the outputs of the transaction the Fuzz client builds, in any order: `["fuzz", K]` for a Fuzz output naming K, `[sats, x]` for a payment to x. Outputs to the change Bitcoin address, the fee, the Fuzz output's sats and any OP_RETURN output that is not a Fuzz output are not asked.

### patronage-builds (Fuzz Patronage, Pay in a key's name; building part, question `builds`)

Pay p 5000 and r 3000 in Q's name, spending one output of 9500 sats at w, with change to w. The transaction holds the two payments and exactly one Fuzz output, naming Q.

```json
{"request": {"name": "Q", "pay": [["p", 5000], ["r", 3000]], "inputs": [["w", 9500]], "change": "w"},
 "answers": {"builds": [["fuzz", "Q"], [5000, "p"], [3000, "r"]]}}
```

## Fuzz Patronage: Patron Proof

Keys: Q is the key the Fuzz outputs name; P, U and T are publishers and S is any other key, unless the situation says otherwise. Each publisher has one address record and one publication unless the situation says otherwise. "Confirmed" means in a block on the best chain. Every answer not listed is not asked.

The signed data goes into `test-vectors.json`.

| id | Situation in | Answers out |
|---|---|---|
| patron-proof-counts | t1, confirmed, pays P 5000 in Q's name. Q's Nostr key signs a patron proof for t1. | proof_counts(Q, t1) true; patrons_of(P) {Q: 5000}; publishers_of(Q) {P: 5000}; is_publisher P true, Q false |
| patron-proof-covers-two-publishers | t2, confirmed, pays P 3000 and U 2000 in Q's name. Q's Nostr key signs one patron proof for t2. | proof_counts(Q, t2) true; patrons_of(P) {Q: 3000}, patrons_of(U) {Q: 2000}; publishers_of(Q) {P: 3000, U: 2000} |
| patron-proof-unconfirmed | t3 pays P 5000 in Q's name, in no block. Q's Nostr key signs a patron proof for t3. | proof_counts(Q, t3) false; patrons_of(P) {}; publishers_of(Q) {}; is_publisher P true |
| patron-proof-confirmed-later | The same events, the same patron proof; t3 now confirmed. | proof_counts(Q, t3) true; patrons_of(P) {Q: 5000}; publishers_of(Q) {P: 5000} |
| patron-proof-key-not-named | t5, confirmed, pays P 5000 in Q's name. Q's Nostr key signs nothing. The Nostr keys of S and of P each sign a patron proof for t5. | proof_counts(S, t5), (P, t5), (Q, t5) all false; patrons_of(P) {Q: 5000}; publishers_of(Q) {P: 5000}, publishers_of(S) {} |
| patron-proof-two-fuzz-outputs | t6a, confirmed, has Fuzz outputs naming Q and S; t6b, confirmed, has two naming Q. Both pay P. Q's Nostr key signs a patron proof for both, S's for t6a. | proof_counts(Q, t6a), (S, t6a), (Q, t6b) all false; patrons_of(P) {}; publishers_of(Q) {}, publishers_of(S) {}; is_publisher P true |
| patron-proof-not-a-fuzz-output | t7a, confirmed, has "FUZZ" plus 32 bytes 0xff (not a valid key) beside a Fuzz output naming Q, and pays P 5000. t7b, confirmed, holds Q's key behind `6a 4c 24` "FUZZ" (39 bytes) and pays P 4000. Q's Nostr key signs a patron proof for both. | proof_counts(Q, t7a) true, (Q, t7b) false; patrons_of(P) {Q: 5000}; publishers_of(Q) {P: 5000} |
| patron-proof-no-patronage | All confirmed, all naming Q: t8a spends 3000 from P's Bitcoin address and pays P 2000; t8b pays S, who has an address record and no publication; t8c pays a Bitcoin address in no address record. Q's Nostr key signs a patron proof for all three. | proof_counts(Q, t8a), (Q, t8b), (Q, t8c) all false; patrons_of(P) {}, patrons_of(S) {}; publishers_of(Q) {}; is_publisher P true, S false |
| patron-proof-publisher-void | P's address records name two Bitcoin addresses (Fuzz Publishing, A key's Bitcoin address). U's Bitcoin address is also in S's address record (Fuzz Publishing, A key's Bitcoin address). T is a publisher. Confirmed, in Q's name: t9a pays P's first Bitcoin address 5000, t9b pays U 3000, t9c pays T 1000. Q's Nostr key signs a patron proof for all three. | proof_counts(Q, t9a) false, (Q, t9b) false, (Q, t9c) true; is_publisher P false, U false, T true; patrons_of(P) {}, patrons_of(U) {}, patrons_of(T) {Q: 1000}; publishers_of(Q) {T: 1000} |
| patron-proof-off-the-best-chain | Blocks b1; b2a on b1; b2b on b1; b3b on b2b; chain tip b3b. t10a (P 5000, Q's name) only in b2a; t10b (P 2000, Q's name) in b3b. Q's Nostr key signs a patron proof for both. | proof_counts(Q, t10a) false, (Q, t10b) true; patrons_of(P) {Q: 2000}; publishers_of(Q) {P: 2000} |
| patron-proof-signature-does-not-hold | t11, confirmed, pays P 5000 in Q's name. An event shaped as Q's patron proof for t11 has a signature that is not valid, so the event does not verify. | proof_counts(Q, t11) false; patrons_of(P) {Q: 5000} |
| patron-proof-p-tags-never-decide | S is a publisher. t12, confirmed, pays P 5000 in Q's name. Q's patron proof for t12 has a `p` tag for S and none for P. | proof_counts(Q, t12) true; patrons_of(P) {Q: 5000}, patrons_of(S) {}; publishers_of(Q) {P: 5000}; is_publisher P true, S true |
| patron-proof-one-transaction-only | t13a (P 5000) and t13b (P 1000), both confirmed, in Q's name. Q's Nostr key signs a patron proof only for t13a. | proof_counts(Q, t13a) true, (Q, t13b) false; patrons_of(P) {Q: 6000}; publishers_of(Q) {P: 6000} |
| patron-proof-deletion-request | t14, confirmed, pays P 5000 in Q's name. Q's Nostr key signs a patron proof for t14, then a deletion request naming it by event id and by coordinate. | proof_counts(Q, t14) true; patrons_of(P) {Q: 5000} |
| patron-proof-created-at-never-decides | t15a and t15b, confirmed, each pay P 5000 in Q's name. Q's patron proof for t15a has created_at 1, before P's address record and publication and before Bitcoin began; for t15b, created_at 4102444800 (the year 2100). | proof_counts(Q, t15a) true, (Q, t15b) true; patrons_of(P) {Q: 10000}; publishers_of(Q) {P: 10000} |
| patron-proof-d-not-the-txid | t16, confirmed, pays P 5000 in Q's name. Q's Nostr key signs two events of the patron proof kind for it: one whose d is t16's txid in upper case, one whose d is its txid in the byte order Bitcoin does not show. | proof_counts(Q, t16) false; patrons_of(P) {Q: 5000} |
| patron-proof-content-never-decides | t17, confirmed, pays P 5000 in Q's name. Q's patron proof for t17 has the content "no". | proof_counts(Q, t17) true; patrons_of(P) {Q: 5000} |

### patron-proof-asks (Fuzz Patronage, Patron proof; building part, question `claim`)

What a Fuzz client asks Q's Nostr key to sign as a patron proof for t1: its d tag, the txid. `<proof>` is `kinds.patron_proof` in test-vectors.json.

```json
{"request": {"claim": "t1"}, "answers": {"claim": {"kind": "<proof>", "tags": [["d", "t1"]], "content": ""}}}
```

## Fuzz Publishing: Publication List

The short form is that of the Words Taken From Others and publication groups above; these test vectors go into `test-vectors.json` signed and in full:

- Keys: P is secret 1, Q secret 2 (as in the Words Taken From Others group), C secret 7, K secret 8. P and Q are publishers only where a test vector gives them an address record and a publication. C's Nostr key signs sets. K is the key the Fuzz outputs name; it is a patron only where a patronage's Fuzz output names it.
- Bitcoin addresses: the P2TR of secret 11 for P, 12 for Q, 17 for C. `K script` is the P2TR of secret 18, in no address record.
- Files: H1 = h("exam file one"), H2 = h("exam file two"), H3 = h("exam file three"), H5 = h("exam file five"), H6 = h(a PNG image whose one tEXt chunk has the keyword `Author` (a keyword PNG predefines, as bytes) and the text "Q Studio"), and H9 = h("exam file nine"), of which no key signs a publication. `UPPER(H1)` is H1 in upper case hex.
- `{"address_record": "P", "at": 0}` is P's address record for P's Bitcoin address. Any other event is `{"by", "kind", "tags", "at"}`, with kind `"publication"`, `"set"` (30003), `"deletion"` (5), or a number; `at` is seconds after 1793000000. `"label": "s1"` names an event, and `id:s1` is its event id.
- `pub:P:H1` is `<pub>:<P>:<H1>`, `<pub>` being `kinds.publication` in test-vectors.json; `set:C:x` is `30003:<C>:x`; `<Q>` alone is Q's key in hex, as in `30023:<Q>:essay`. These forms are expanded wherever they stand: in tags, in content and in answers.
- `"private": [tags]` is NIP-44 content: the tags' JSON, encrypted from the signer's key to itself. `"content": "..."` is the content as given, unencrypted.
- A transaction is `{"outputs", "prevouts"}`, with `["fuzz", "K"]` for a Fuzz output naming K and `[sats, "P"]` for P's Bitcoin address. A situation with no `"chain"` has one block, on the best chain, holding every transaction.
- `items`: each publication list's items, in tag order, each repeat kept, compared in order. `items` is asked only of publication lists. A Fuzz client that reads no publication list skips the answers `is_publication_list` and `items`.

### lists-bookmark-set-no-publication

About: ordinary bookmark sets that point at no publication are not publication lists, and a set's d means nothing, even when it is a file's hash.

```json
{"situation": {"events": [
  {"label": "p1", "by": "P", "kind": "publication", "tags": [["d", "H1"]], "at": 10},
  {"by": "C", "kind": "set", "tags": [["d", "reading"], ["a", "30023:<Q>:essay"], ["e", "id:p1"]], "at": 50},
  {"by": "C", "kind": "set", "tags": [["d", "empty"]], "at": 50},
  {"by": "C", "kind": "set", "tags": [["d", "H1"], ["a", "30023:<Q>:essay"]], "at": 50}]},
 "answers": {"is_publication_list": {"set:C:reading": false, "set:C:empty": false, "set:C:H1": false}}}
```

Covers: Fuzz Publishing, Publication List and Items (an `e` tag is never an item); a set's d is read by nothing; edge: bookmark set with no publication.

### lists-mixed-list

About: one set pointing at publications of two keys, with other tags between them, keeps its order; an item listed twice is two items; a relay hint in an `a` tag is not read.

```json
{"situation": {"events": [
  {"by": "P", "kind": "publication", "tags": [["d", "H1"]], "at": 10},
  {"label": "p2", "by": "P", "kind": "publication", "tags": [["d", "H2"]], "at": 10},
  {"by": "P", "kind": "publication", "tags": [["d", "H5"]], "at": 10},
  {"by": "Q", "kind": "publication", "tags": [["d", "H3"]], "at": 10},
  {"by": "C", "kind": "set", "tags": [["d", "mix"], ["a", "pub:Q:H3"], ["a", "30023:<Q>:essay"],
                                      ["e", "id:p2"], ["a", "pub:P:H1"], ["a", "pub:P:H5"]], "at": 50},
  {"by": "C", "kind": "set", "tags": [["d", "twice"], ["a", "pub:P:H1"], ["a", "pub:P:H1"]], "at": 50},
  {"by": "C", "kind": "set", "tags": [["d", "hint"], ["a", "pub:P:H2", "wss://relay.example"]], "at": 50}]},
 "answers": {
  "is_publication_list": {"set:C:mix": true, "set:C:twice": true, "set:C:hint": true},
  "items": {"set:C:mix": ["pub:Q:H3", "pub:P:H1", "pub:P:H5"],
            "set:C:twice": ["pub:P:H1", "pub:P:H1"],
            "set:C:hint": ["pub:P:H2"]}}}
```

Covers: Fuzz Publishing, Publication List and Items (order kept, each repeat kept, other tags not read); edge: mixed list.

### lists-private-entries-not-read

About: an `a` tag in a set's content, encrypted or not, makes no publication list and is never an item.

```json
{"situation": {"events": [
  {"by": "P", "kind": "publication", "tags": [["d", "H1"]], "at": 10},
  {"by": "Q", "kind": "publication", "tags": [["d", "H3"]], "at": 10},
  {"by": "C", "kind": "set", "tags": [["d", "secret"]], "private": [["a", "pub:P:H1"]], "at": 50},
  {"by": "C", "kind": "set", "tags": [["d", "half"], ["a", "pub:P:H1"]], "private": [["a", "pub:Q:H3"]], "at": 50},
  {"by": "C", "kind": "set", "tags": [["d", "plain"]], "content": "[[\"a\",\"pub:P:H1\"]]", "at": 50}]},
 "answers": {
  "is_publication_list": {"set:C:secret": false, "set:C:half": true, "set:C:plain": false},
  "items": {"set:C:half": ["pub:P:H1"]}}}
```

Covers: Fuzz Publishing, Items. A Fuzz client running these test vectors holds no secret of C, so `set:C:secret` alone catches nothing; `set:C:plain` catches a Fuzz client that reads the content.

### lists-other-set-kind

About: an `a` item pointing at a NIP-51 set of another kind points at nothing, even when that set points at a publication.

```json
{"situation": {"events": [
  {"by": "P", "kind": "publication", "tags": [["d", "H1"]], "at": 10},
  {"by": "C", "kind": 30004, "tags": [["d", "curated"], ["a", "pub:P:H1"]], "at": 50},
  {"by": "C", "kind": "set", "tags": [["d", "outer"], ["a", "30004:<C>:curated"]], "at": 50}]},
 "answers": {"is_publication_list": {"set:C:outer": false}}}
```

Covers: Fuzz Publishing, The Set At A Coordinate. The kind 30004 set itself is checked by words-set-other-kind.

### lists-list-of-two-lists

About: a list whose items are two lists of the same key's publications, and a list by another key that points only at it.

```json
{"situation": {"events": [
  {"address_record": "P", "at": 0},
  {"by": "P", "kind": "publication", "tags": [["d", "H1"]], "at": 10},
  {"by": "P", "kind": "publication", "tags": [["d", "H2"]], "at": 10},
  {"by": "P", "kind": "publication", "tags": [["d", "H5"]], "at": 10},
  {"by": "P", "kind": "set", "tags": [["d", "one"], ["a", "pub:P:H1"], ["a", "pub:P:H2"]], "at": 50},
  {"by": "P", "kind": "set", "tags": [["d", "two"], ["a", "pub:P:H5"]], "at": 50},
  {"by": "P", "kind": "set", "tags": [["d", "both"], ["a", "set:P:one"], ["a", "set:P:two"]], "at": 60},
  {"by": "C", "kind": "set", "tags": [["d", "outer"], ["a", "set:P:both"]], "at": 70}]},
 "answers": {
  "is_publication_list": {"set:P:one": true, "set:P:two": true, "set:P:both": true, "set:C:outer": true},
  "items": {"set:P:both": ["set:P:one", "set:P:two"], "set:C:outer": ["set:P:both"]}}}
```

Covers: Fuzz Publishing, Publication List (a set that points only at publication lists, two levels deep) and Items; edge: a list of two lists by one key.

### lists-ring-of-two

About: a ring of two sets that points at no publication is never a publication list; a ring that does is, and following it ends.

```json
{"situation": {"events": [
  {"by": "P", "kind": "publication", "tags": [["d", "H1"]], "at": 10},
  {"by": "Q", "kind": "publication", "tags": [["d", "H3"]], "at": 10},
  {"by": "C", "kind": "set", "tags": [["d", "ring-a"], ["a", "set:C:ring-b"]], "at": 50},
  {"by": "C", "kind": "set", "tags": [["d", "ring-b"], ["a", "set:C:ring-a"]], "at": 50},
  {"by": "C", "kind": "set", "tags": [["d", "loop-a"], ["a", "set:C:loop-b"], ["a", "pub:P:H1"]], "at": 50},
  {"by": "C", "kind": "set", "tags": [["d", "loop-b"], ["a", "set:C:loop-a"]], "at": 50},
  {"by": "C", "kind": "set", "tags": [["d", "self"], ["a", "set:C:self"], ["a", "pub:Q:H3"]], "at": 50}]},
 "answers": {
  "is_publication_list": {"set:C:ring-a": false, "set:C:ring-b": false,
                          "set:C:loop-a": true, "set:C:loop-b": true, "set:C:self": true},
  "items": {"set:C:loop-a": ["set:C:loop-b", "pub:P:H1"],
            "set:C:loop-b": ["set:C:loop-a"],
            "set:C:self": ["set:C:self", "pub:Q:H3"]}}}
```

Covers: Fuzz Publishing, Publication List (a ring alone counts for nothing, and a Fuzz client that follows items without skipping a list it is already inside never answers); edge: ring of two lists.

### lists-set-deleted-by-coordinate

About: a deletion request by the set's own key, naming its coordinate, stops the set being read, and an `a` item pointing at it points at nothing; the Nostr key signing the set again with a later created_at brings it back, and at the same created_at does not.

```json
{"situation": {"events": [
  {"by": "P", "kind": "publication", "tags": [["d", "H1"]], "at": 10},
  {"by": "P", "kind": "publication", "tags": [["d", "H2"]], "at": 10},
  {"by": "C", "kind": "set", "tags": [["d", "old"], ["a", "pub:P:H1"]], "at": 50},
  {"by": "C", "kind": "set", "tags": [["d", "holder"], ["a", "set:C:old"]], "at": 55},
  {"by": "C", "kind": "deletion", "tags": [["a", "set:C:old"]], "at": 60},
  {"by": "C", "kind": "set", "tags": [["d", "tie"], ["a", "pub:P:H1"]], "at": 50},
  {"by": "C", "kind": "deletion", "tags": [["a", "set:C:tie"]], "at": 50},
  {"by": "C", "kind": "set", "tags": [["d", "back"], ["a", "pub:P:H1"]], "at": 50},
  {"by": "C", "kind": "deletion", "tags": [["a", "set:C:back"]], "at": 60},
  {"by": "C", "kind": "set", "tags": [["d", "back"], ["a", "pub:P:H2"]], "at": 70},
  {"by": "C", "kind": "set", "tags": [["d", "again"], ["a", "pub:P:H1"]], "at": 50},
  {"by": "C", "kind": "deletion", "tags": [["a", "set:C:again"]], "at": 60},
  {"by": "C", "kind": "set", "tags": [["d", "again"], ["a", "pub:P:H2"]], "at": 60}]},
 "answers": {
  "is_publication_list": {"set:C:old": false, "set:C:holder": false, "set:C:tie": false,
                          "set:C:back": true, "set:C:again": false},
  "items": {"set:C:back": ["pub:P:H2"]}}}
```

Covers: Fuzz Publishing, Set Deleted (at or after the latest version; a later version is read again, one at the same second is not) and Publication List (an `a` item points at the latest version); edge: set deleted by coordinate.

### lists-deletion-that-does-not-count

About: a deletion request naming a set only by event id, or signed by another Nostr key, changes nothing.

```json
{"situation": {"events": [
  {"by": "P", "kind": "publication", "tags": [["d", "H1"]], "at": 10},
  {"label": "s1", "by": "C", "kind": "set", "tags": [["d", "by-id"], ["a", "pub:P:H1"]], "at": 50},
  {"by": "C", "kind": "deletion", "tags": [["e", "id:s1"], ["k", "30003"]], "at": 60},
  {"by": "C", "kind": "set", "tags": [["d", "by-other"], ["a", "pub:P:H1"]], "at": 50},
  {"by": "Q", "kind": "deletion", "tags": [["a", "set:C:by-other"]], "at": 60}]},
 "answers": {
  "is_publication_list": {"set:C:by-id": true, "set:C:by-other": true},
  "items": {"set:C:by-id": ["pub:P:H1"], "set:C:by-other": ["pub:P:H1"]}}}
```

Covers: Fuzz Publishing, Set Deleted. A relay that follows NIP-09 may stop answering with `s1`; this Fuzz client has seen it.

### lists-latest-version-replaces

About: an `a` item pointing at a set follows that set's latest version, whether the latest version gained a publication or lost it.

```json
{"situation": {"events": [
  {"by": "P", "kind": "publication", "tags": [["d", "H1"]], "at": 10},
  {"by": "P", "kind": "publication", "tags": [["d", "H2"]], "at": 10},
  {"by": "C", "kind": "set", "tags": [["d", "emptied"], ["a", "pub:P:H1"]], "at": 50},
  {"by": "C", "kind": "set", "tags": [["d", "emptied"], ["a", "30023:<Q>:essay"]], "at": 60},
  {"by": "C", "kind": "set", "tags": [["d", "grown"], ["a", "30023:<Q>:essay"]], "at": 50},
  {"by": "C", "kind": "set", "tags": [["d", "grown"], ["a", "pub:P:H2"]], "at": 60},
  {"by": "C", "kind": "set", "tags": [["d", "via-emptied"], ["a", "set:C:emptied"]], "at": 80},
  {"by": "C", "kind": "set", "tags": [["d", "via-grown"], ["a", "set:C:grown"]], "at": 80}]},
 "answers": {
  "is_publication_list": {"set:C:grown": true, "set:C:via-emptied": false, "set:C:via-grown": true},
  "items": {"set:C:grown": ["pub:P:H2"], "set:C:via-grown": ["set:C:grown"]}}}
```

Covers: Fuzz Publishing, Publication List. A set whose later version points at nothing, and ties at the same second, are checked by words-latest-later and words-latest-tie (Definitions And Test Vectors, Latest version).

### lists-withdrawn-and-unseen

About: a set pointing at a withdrawn publication is still a publication list; a set whose only `a` item has no publication at its coordinate, or names the coordinate with the hash in upper case, is not one.

```json
{"situation": {"events": [
  {"address_record": "P", "at": 0},
  {"by": "P", "kind": "publication", "tags": [["d", "H1"]], "at": 10},
  {"by": "P", "kind": "publication", "tags": [["d", "H2"]], "at": 10},
  {"by": "P", "kind": "deletion", "tags": [["a", "pub:P:H2"]], "at": 20},
  {"by": "C", "kind": "set", "tags": [["d", "after"], ["a", "pub:P:H2"]], "at": 50},
  {"by": "C", "kind": "set", "tags": [["d", "unseen"], ["a", "pub:P:H9"]], "at": 50},
  {"by": "C", "kind": "set", "tags": [["d", "upper"], ["a", "<pub>:<P>:UPPER(H1)"]], "at": 50}]},
 "answers": {
  "is_withdrawn": {"pub:P:H2": true},
  "is_publisher": {"P": true},
  "is_publication_list": {"set:C:after": true, "set:C:unseen": false, "set:C:upper": false},
  "items": {"set:C:after": ["pub:P:H2"]}}}
```

Covers: Fuzz Publishing, A Publication's Coordinate (a withdrawn publication is still a publication), Items (an `a` item with nothing at its coordinate is not an item) and Publication List (an `a` item names a coordinate character for character, as Definitions And Test Vectors, Coordinate reads it).

### lists-latest-not-a-publication

About: an `a` item points at a coordinate where the key has signed a publication, whatever the latest event there is. P's Nostr key signs a publication of H1 at 10, and at 20 an event of the publication kind at the same coordinate with two d tags, both H1, which is not a publication. C's set has one `a` item naming that coordinate, so it is a publication list.

```json
{"situation": {"events": [
  {"address_record": "P", "at": 0},
  {"by": "P", "kind": "publication", "tags": [["d", "H1"]], "at": 10},
  {"by": "P", "kind": "publication", "tags": [["d", "H1"], ["d", "H1"]], "at": 20},
  {"by": "C", "kind": "set", "tags": [["d", "newest"], ["a", "pub:P:H1"]], "at": 50}]},
 "answers": {
  "is_publication_list": {"set:C:newest": true},
  "items": {"set:C:newest": ["pub:P:H1"]}}}
```

Covers: Fuzz Publishing, Publication List and A Publication's Coordinate; edge: the latest event at a publication's coordinate is not a publication.

### lists-list-pays-no-one

About: C's Nostr key and Bitcoin address sign an address record, and C's Nostr key signs a publication list and no publication. C is no publisher, and a payment to its Bitcoin address, in a transaction whose Fuzz output names K, is no patronage.

```json
{"situation": {"events": [
  {"address_record": "P", "at": 0},
  {"address_record": "C", "at": 0},
  {"by": "P", "kind": "publication", "tags": [["d", "H1"]], "at": 10},
  {"by": "Q", "kind": "publication", "tags": [["d", "H3"]], "at": 10},
  {"by": "C", "kind": "set", "tags": [["d", "picks"], ["a", "pub:P:H1"], ["a", "pub:Q:H3"]], "at": 50}],
  "transactions": [
    {"outputs": [["fuzz", "K"], [3000, "C"], [500, "K script"]], "prevouts": [["K script", 3700]]},
    {"outputs": [["fuzz", "K"], [2000, "P"], [500, "K script"]], "prevouts": [["K script", 2700]]}]},
 "answers": {
  "is_publisher": {"C": false, "P": true},
  "patrons_of": {"C": {}, "P": {"K": 2000}},
  "publishers_of": {"K": {"P": 2000}},
  "is_publication_list": {"set:C:picks": true}}}
```

Covers: Fuzz Publishing, Publisher; a publication list pays no one (Fuzz Publishing, Notes).

### lists-credit-changes-nothing

About: two keys each sign a publication of the same file, whose credit names "Q Studio", and Q's profile name is "Q Studio"; neither decides anything.

```json
{"situation": {"events": [
  {"address_record": "P", "at": 0},
  {"address_record": "Q", "at": 0},
  {"by": "Q", "kind": 0, "tags": [], "content": "{\"name\":\"Q Studio\"}", "at": 0},
  {"by": "P", "kind": "publication", "tags": [["d", "H6"]], "at": 10},
  {"by": "Q", "kind": "publication", "tags": [["d", "H6"]], "at": 10}],
  "transactions": [
    {"outputs": [["fuzz", "K"], [1000, "P"], [500, "K script"]], "prevouts": [["K script", 1700]]}]},
 "answers": {
  "is_publisher": {"P": true, "Q": true},
  "is_withdrawn": {"pub:P:H6": false, "pub:Q:H6": false},
  "patrons_of": {"P": {"K": 1000}, "Q": {}},
  "publishers_of": {"K": {"P": 1000}}}}
```

H6's credit names "Q Studio", as Q's profile name does, yet the payment counts only for P, whose Bitcoin address it pays; no answer reads the credit or Q's profile name.

Covers: Fuzz Patronage, A Publisher's Patrons And A Patron's Publishers (no answer reads a credit). A Fuzz client that tied the credit to Q through Q's profile name, and counted the payment for Q, fails it.

## Across The Parts

Every question here is one the format already asks (`is_publisher`, `patrons_of`, `publishers_of`, `is_withdrawn`). The rows check these entries: Fuzz Patronage, The Fuzz Output Never Changes, across-mark-ii-alone and across-mark-ii-then-mark-iii; Definitions And Test Vectors, Fuzz Client, across-view-without-address-record and across-view-with-address-record; Definitions And Test Vectors, Best chain and confirmed, across-before-a-reorg and across-after-a-reorg; Fuzz Patronage, Patron, across-patron-signs-nothing and across-paid-from-a-strangers-wallet; Fuzz Patronage, A Publisher's Patrons And A Patron's Publishers, across-one-patron-many-publishers; Fuzz Publishing, Publication, across-same-file-two-keys.

The signed data goes into `test-vectors.json`. across-mark-ii-alone and across-view-without-address-record ask only for false and empty answers, so each is paired with a test vector that a Fuzz client that has seen nothing fails.

Keys: P publisher (secret 1), Q patron (2), S stranger (3), R a second publisher (4), T a key with no address record (5). Bitcoin addresses: the P2TR of secret 11 for P, 14 for R, 13 for S; the P2TR of secret 16 is in no address record. H1 is the SHA-256 of "exam file one". A publisher has one address record and one publication unless the situation says otherwise. "Confirmed" means in a block on the best chain. The paying wallet pays from a P2WPKH Bitcoin address in no address record unless the situation says otherwise.

| id | Situation in | Answers out |
|---|---|---|
| across-patron-signs-nothing | Q's Nostr key has signed no event. t1, confirmed, pays P 5000 in Q's name. | is_publisher P true, Q false; patrons_of(P) {Q: 5000}; publishers_of(Q) {P: 5000} |
| across-paid-from-a-strangers-wallet | S is a publisher. t2, confirmed, spends 9000 from S's Bitcoin address, names Q, pays P 5000 and 3000 back to S. | is_publisher P true, S true, Q false; patrons_of(P) {Q: 5000}, patrons_of(S) {}; publishers_of(Q) {P: 5000}, publishers_of(S) {} |
| across-one-patron-many-publishers | t3, confirmed, names Q, pays P 3000, R 2000 and 1000 to a Bitcoin address in no address record (secret 16). | is_publisher P true, R true, T false; patrons_of(P) {Q: 3000}, patrons_of(R) {Q: 2000}, patrons_of(T) {}; publishers_of(Q) {P: 3000, R: 2000} |
| across-same-file-two-keys | The Nostr keys of P and R each sign a publication of the same file H1, and P's signs a withdrawal of pub:P:H1. | is_publisher P true, R true; is_withdrawn pub:P:H1 true, pub:R:H1 false |
| across-mark-ii-alone | P has only Mark II's kind 31339 event, with an `address` tag for P's Bitcoin address. S's Nostr key signs Mark II's kind 9740 event, as a Fuzz client's Nostr key did under Mark II: Q paid P 9000 in t5. t5, confirmed, holds Mark II's 36 bytes, as the 38-byte script, naming Q, and pays P 5000. | is_publisher P false; patrons_of(P) {}; publishers_of(Q) {} |
| across-mark-ii-then-mark-iii | The same, and P's Nostr key and the same Bitcoin address sign an address record, and P's Nostr key signs a publication. | is_publisher P true; patrons_of(P) {Q: 5000}; publishers_of(Q) {P: 5000} |
| across-view-without-address-record | One Fuzz client has seen P's publication and t8 (confirmed, P 5000 in Q's name), not P's address record. | is_publisher P false; patrons_of(P) {}; publishers_of(Q) {} |
| across-view-with-address-record | Another has also seen P's address record. | is_publisher P true; patrons_of(P) {Q: 5000}; publishers_of(Q) {P: 5000} |
| across-before-a-reorg | Blocks b1, b2a on b1; tip b2a. t10 (P 5000 in Q's name) in b2a. | patrons_of(P) {Q: 5000}; publishers_of(Q) {P: 5000} |
| across-after-a-reorg | Also b2b on b1, b3b on b2b; tip b3b. t11 spends the same outputs as t10, pays P 5000 in S's name, in b2b. | patrons_of(P) {S: 5000}; publishers_of(Q) {}, publishers_of(S) {P: 5000} |

## License

The test vectors are dedicated to the public domain under the Unlicense (SPDX: Unlicense), as the Fuzz text is.

## References

*NIP-09: Event deletion request*. (2026). Read at commit bec0fc8 of the NIPs repository. <https://github.com/nostr-protocol/nips/blob/bec0fc8/09.md>

Merged NIPs are cited by number from the NIPs repository, read at commit bec0fc8 (<https://github.com/nostr-protocol/nips/tree/bec0fc8>); the BIPs, BIP-322 and BIP-340 among them, from the BIPs repository, read at commit 9f3d3bc (<https://github.com/bitcoin/bips/tree/9f3d3bc>); Bitcoin Core's standard script flags, read at commit c77b42d (<https://github.com/bitcoin/bitcoin/blob/c77b42d/src/policy/policy.h>).
