# Changelog

This package is intended for internal use in generating custom script builds at design system build time.

## 2026-12-22 `2.0.1`

#### 🐛 Bug fixes

- Strictly parses all deferred release records (supporting single-file and multi-file callers), builds selected workspaces safely without shell interpolation or `PATH` lookup, and skips empty selections without triggering an unfiltered build. ([#608](https://github.com/TiendaNube/nimbus-design-system/pull/608) by [@prescillahurbin-tiendanube](https://github.com/prescillahurbin-tiendanube))

## 2026-12-17 `2.0.0`

#### 🛠 Breaking changes

- Removes the unused remote GitHub Action build trigger from the package builder so credentials cannot be sent to arbitrary destinations; consumers calling that capability must remove the call. ([#688](https://github.com/TiendaNube/nimbus-design-system/pull/688) by [@noecondoleo](https://github.com/noecondoleo))

#### 🐛 Bug fixes

- Stops storing a personal access token in the publishing workspace environment and validates release workflow inputs against command injection. ([#688](https://github.com/TiendaNube/nimbus-design-system/pull/688) by [@noecondoleo](https://github.com/noecondoleo))

## 2026-11-25 `1.12.1`

#### 🐛 Bug fixes

- `yarn publish:rc`: a `workspace:^` peer on `@nimbus-ds/styles` is published with a range that accepts a `@nimbus-ds/styles` release candidate. The new `--styles-rc=<version>` option picks that RC (for example `--styles-rc=9.74.0-rc.2`, published as `^9.74.0-rc.2`). Without it, if all unreleased styles RCs (those whose version is not published as stable yet) share one version, the first RC of that version is used; if there are RCs for several versions, the publisher stops before building and asks for `--styles-rc`. The original range is restored after publishing, and regular releases keep `workspace:^`. `yarn publish:rc` now exits with code 1 when it cannot publish, so the `publish-rc-manual` workflow fails instead of passing; the workflow takes the styles RC in the new optional `styles_rc` input. ([#673](https://github.com/TiendaNube/nimbus-design-system/pull/673) by [@noecondoleo](https://github.com/noecondoleo))

## 2026-11-05 `1.12.0`

#### 🎉 New features

- Added `/next` subpath support in `Docgen` and `SourceMap` (`validateNextInMemory`), and updated `PackageBuilder` to aggregate packages across all `.yarn/versions/*.yml` manifests. ([#597](https://github.com/TiendaNube/nimbus-design-system/pull/597) by [@harrytiendanube](https://github.com/harrytiendanube))

## 2026-09-03 `1.9.0`

#### 🎉 New features

- Added `runPreviewLinksCli`/`resolveStoryTargets`/`buildCommentBody` — the Storybook preview deep-link resolver shared between nimbus-design-system and nimbus-patterns, so both repos' `preview-storybook.yml` can consume it instead of each carrying its own copy. ([#518](https://github.com/TiendaNube/nimbus-design-system/pull/518) by [@EzeNube](https://github.com/EzeNube))

## 2026-01-13 `1.8.1`

#### 🐛 Bug fixes

- Fixed `typescript-json-schema` to skip lib check and adds better error handling. ([#404](https://github.com/TiendaNube/nimbus-design-system/pull/404) by [@joacotornello](https://github.com/joacotornello))

## 2025-08-05 `1.8.0`

#### 🎉 New features

- Added `publish-rc` script to publish Release Candidate versions of Nimbus packages. ([#328](https://github.com/TiendaNube/nimbus-design-system/pull/328) by [@joacotornello](https://github.com/joacotornello))

## 2025-06-04 `1.7.0`

#### 🎉 New features

- Added `generateBundle` function to `Docgen` class to generate a .json bundle file of all components and subcomponents documentation. ([#296](https://github.com/TiendaNube/nimbus-design-system/pull/296) by [@joacotornello](https://github.com/joacotornello))

- Added `GeneratedDoc` type and improved logging. ([#296](https://github.com/TiendaNube/nimbus-design-system/pull/296) by [@joacotornello](https://github.com/joacotornello))

## 2025-03-20 `1.6.1` and `1.6.2`

#### 🐛 Bug fixes

- Rebuild after failed release. ([#277](https://github.com/TiendaNube/nimbus-design-system/pull/277) by [@joacotornello](https://github.com/joacotornello))

## 2025-03-18 `1.6.0`

#### 🎉 New features

- Improved ComponentBuilder flexibility to support generic usage, including Nimbus Patterns. ([#276](https://github.com/TiendaNube/nimbus-design-system/pull/276) by [@joacotornello](https://github.com/joacotornello))

### 💡 Others

- Rebuild after build process changes to add support for modular imports and Server Components. ([#276](https://github.com/TiendaNube/nimbus-design-system/pull/276) by [@joacotornello](https://github.com/joacotornello))

## 2025-03-07 `1.5.0`

#### 🐛 Bug fixes

- Docgen process won't break if some of the builds fails in between ([#272](https://github.com/TiendaNube/nimbus-design-system/pull/272) by [@joacotornello](https://github.com/joacotornello))

## 2023-07-07 `1.4.0`

#### 🎉 New features

- Added new script to run builds on npm packages and github actions. ([#172](https://github.com/TiendaNube/nimbus-design-system/pull/172) by [@juniorconquista](https://github.com/juniorconquista))

## 2023-05-24 `1.3.0`

#### 🎉 New features

- Added the `packageName` and `version` props to the documentation generation script. ([#165](https://github.com/TiendaNube/nimbus-design-system/pull/165) by [@juniorconquista](https://github.com/juniorconquista))

## 2023-04-11 `1.2.1`

#### 🐛 Bug fixes

- Fixed regex creating list of subcomponents of a component. ([#142](https://github.com/TiendaNube/nimbus-design-system/pull/142) by [@juniorconquista](https://github.com/juniorconquista))

## 2023-03-24 `1.1.0`

### 💡 Others

- Added feature to generate as property on polymorphic components. ([#134](https://github.com/TiendaNube/nimbus-design-system/pull/134) by [@juniorconquista](https://github.com/juniorconquista))

## 2023-03-19 `1.0.0`

### 🎉 New features

- Added Docgen class for generating documentation from typing components and subcomponents. ([#126](https://github.com/TiendaNube/nimbus-design-system/pull/126) by [@juniorconquista](https://github.com/juniorconquista))

### 📚 3rd party library updates

- Added `change-case@4.1.2`. ([#126](https://github.com/TiendaNube/nimbus-design-system/pull/126) by [@juniorconquista](https://github.com/juniorconquista))
- Added `typescript-json-schema@0.55.0`. ([#126](https://github.com/TiendaNube/nimbus-design-system/pull/126) by [@juniorconquista](https://github.com/juniorconquista))
