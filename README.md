# Networks

Explore connected networks and manage cross-network connections.

The relay registers networks, maintains checkpoints and carries messages. A local display of an available network does not establish endorsement.

## Psinet

Psinet uses this repository's Store listing and icon. Its pinned Psibase Relay
package provides the page, plugin, services and companion verifier together.
Relay claims name the stored code of @verify-rly by its full 32-byte hash.
The development build below still needs the companion verifier from Psinet's
pinned package. The verifier runs on @verify-rly with the isVerify flag.

## Work in PsiDE

1. In **Open from GitHub**, choose **gofractally/relay** on `main` or open this directory. Use the SDK version in [pside.lock](pside.lock).
2. Choose **Tests** → **Run all** or run `psidk test .` from this checkout. Both runners use [tests/suite.json](tests/suite.json) and local fixtures. Use `psidk test . --list` for exact names to pass to `--suite` or `--case`.
3. Review the pinned service interfaces in **Dependencies**. Build the web view and the Rust targets in [app.toml](app.toml) together. A successful build includes the service schemas, documentation, source snapshot and module digests.
4. Use a disposable development chain for integration tests. Review @relay and all its companion accounts in [network.json](network.json) before approving installation.

## Reproduce the build

Install the [PsiSDK](https://github.com/gofractally/psisdk) matching [pside.lock](pside.lock) and put `psidk` on your PATH. Choose a fresh output directory outside the checkout.

```sh
psidk deps check .
psidk build . --profile release --out ../relay-build
psidk verify ../relay-build
```

## Source and maintenance

* [API and service documentation](docs/API.md)
* [Browser development](tools/README.md)
* [Rust service and client sources](rust)
* [App Store listing](appstore/listing.md)

Make changes and run the tests in this repository. A platform release selects a reviewed commit and package digest independently of the latest development branch.
