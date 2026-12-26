# Networks service API

The authoritative interface is the schema embedded in the compiled service. The SDK checks the action annotations against that schema and binds the documentation to the exact schema bytes by SHA-256.

| Service | Action reference | Generated files under `schema/` |
| --- | --- | --- |
| @relay | [relay.rs](relay.rs) | `relay.json` and `relay.docs.json` |
| @verify-rly | [verify-rly.rs](verify-rly.rs) | `verify-rly.json` and `verify-rly.docs.json` |
| @relay+1 | [relay-rpc.rs](relay-rpc.rs) | `relay-rpc.json` and `relay-rpc.docs.json` |

## Queries

* [r-relay](../rust/r-relay/query.graphql)

On this app’s host, `GET /graphql` returns the schema. Send a query to `POST /graphql` as `application/graphql` text or as an `application/json` object with a `query` field. Check the JSON response for `errors` even on HTTP 200.

@relay+1 serves the public [relay schema](../rust/r-relay/query.graphql). `query { chainId }` reads the local chain identifier. Use `networks`, `connected` and `endorsements` to inspect channels and producer decisions.

The plugin can also post a content ID as `application/x-relay-content`. This is a binary lookup. A leading byte of `0x01` precedes the content. A lone `0x00` means the lookup returned no content.

## Development network

The [package](../network.json) includes the @verify-rly verifier. Installation alone does not establish a trusted connection. Verify the local chain identifier and check the expected endorsements separately.

## Changing the interface

Update the Rust implementation and the matching action annotations. Document who may call each action, each argument and the result. Regenerate affected client queries and update their tests. Check service schemas and imported dependencies before publishing a new revision.
