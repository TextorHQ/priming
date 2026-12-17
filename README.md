# Priming

Priming is a proposed open protocol for the memory an AI agent reads before it thinks. Before every model turn, the harness asks a memory server one question: what should the model know, here, for these people? The server answers with memory in three layers, as text ready for the prompt, and promises that every memory in the answer is one that every reader of the reply may already see.

**Status: draft 0.6.** Not yet submitted to any standards body. Anything may change before 1.0.

- **The spec:** [`spec/priming.md`](spec/priming.md)
- **The schemas:** [`spec/request.schema.json`](spec/request.schema.json) and [`spec/answer.schema.json`](spec/answer.schema.json), JSON Schema 2020-12
- **The docs site:** built from this repo by `site/`, served at textorhq.github.io/priming

## Why its own repo

Priming started inside [Mordant](https://github.com/TextorHQ/mordant), the first memory server that implements it. A standard that lives inside one product reads as that product's feature. Here it stands on its own, so any memory server or agent harness can implement it from the spec, and changes to it are proposed and argued in the open.

## Implementations

| Project | Side | Draft |
| --- | --- | --- |
| [Mordant](https://github.com/TextorHQ/mordant) | Memory server | 0.6 |

Built another? Open a pull request that adds a row.

## Propose a change

Start with an issue or a discussion. See [CONTRIBUTING.md](CONTRIBUTING.md).

## License

The spec, its figures and its schemas are under [CC BY 4.0](LICENSE): copy, adapt and implement them, with credit to Textor. The fonts in `site/public/fonts` are under the SIL Open Font License; their licences sit beside them.
