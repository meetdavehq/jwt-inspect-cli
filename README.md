# jwt-inspect-cli

[![License: MIT](https://img.shields.io/badge/license-MIT-green.svg)](LICENSE)
[![Node](https://img.shields.io/badge/node-%3E%3D18-339933?logo=node.js&logoColor=white)](#)
[![Build100](https://img.shields.io/badge/Build100-%2318-blue)](#)

> **Real auth debugging tool:** decode a JWT’s header + payload and show `exp`/`iat` timing. Does **not** verify signatures — for local debug only.

---

## Overview

Paste a token from browser cookies / `Authorization` header and instantly see claims without jwt.io.

## Problem statement

Developers constantly paste tokens into websites to debug expiry/`sub` claims. Offline CLI is safer and scriptable.

## Features

- Base64url decode header/payload  
- `exp` / `iat` / `nbf` human timestamps  
- stdin / file / argv input  
- `--json`  

## Installation

```bash
git clone https://github.com/meetdavehq/jwt-inspect-cli.git
cd jwt-inspect-cli
node bin/jwt.js --file=examples/sample.jwt
```

## Usage

```bash
node bin/jwt.js eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
node bin/jwt.js --file=token.txt --json
echo "$TOKEN" | node bin/jwt.js
```

## Configuration

None.

## API Reference

`decodeJwt(token)` · `expiryInfo(payload)` · `base64UrlDecode(s)`

## Folder structure

```
jwt-inspect-cli/
├── bin/jwt.js
├── src/inspect.js
└── examples/
```

## Architecture

```
token → split → base64url decode → JSON + timing
```

## Roadmap

- [ ] Optional HMAC verify with secret  
- [ ] JWKS fetch for RS256  

## Contributing

CONTRIBUTING.md

## License

MIT

## SEO keywords

jwt decode cli, inspect jwt payload, jwt exp check, offline jwt decoder

## Related projects

- Build100 #4 `fastapi-jwt-auth`

## Credits

Build100 project #18.

## FAQ

**Is this secure for production auth?**  
No. Inspection only.

## Troubleshooting

| Issue | Fix |
|---|---|
| Invalid segment | Token truncated/copy error |

## Future improvements

- Colorized expired vs valid  


## Author

Built by **Dave** ([@meetdavehq](https://github.com/meetdavehq)) as part of the Build100 challenge.

- Portfolio: [meetdave.space](https://meetdave.space)
- GitHub: [github.com/meetdavehq](https://github.com/meetdavehq)
- Email: olumefundavid@gmail.com


---

**Build100 project #18** · Beginner · Node CLI · v1.0.0
