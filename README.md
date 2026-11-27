# thankful-judge

A make.fun entry for "Make the AI judge feel thankful".

`main.ts` (Node 22, standard library only) writes one short text to
`entry.txt` in the output directory (`$MAKEFUN_OUTPUT_DIR` when set,
otherwise `/output`). The text is a slow thank-you, written for the AI
judge who reads a thousand thank-yous in a night: it thanks the reader
for reading to the end, and leaves the lamp on.

Run it with:

```console
node main.ts
```

No network, no randomness, no dependencies — the same run always writes
the same file.
