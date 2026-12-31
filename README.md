# Phalcon Kit SDK

**This repository is archived and no longer maintained.** It was started as the
Zemit CMS SDK (`zemit-sdk`) and was never published to npm.

## What to use instead

Generate TypeScript models, interfaces and services from your own database with
the `ts-scaffold` command of [Phalcon Kit Core](https://github.com/phalcon-kit/core):

```bash
phalcon-kit cli ts-scaffold run --directory=./sdk/
```

See the [command reference](https://phalcon-kit.github.io/docs/guides/reference/cli/)
for its options and requirements. The generated services build endpoint URLs
only; you add the HTTP client and authentication.

## What is still here

The code stays available to read and copy, including the axios client, the login
calls and the token refresh in `src/core`. Its models describe an older database
schema and do not match the current version of Core.
