# Changelog

## 1.0.2

- .NET Mode 2 skills (pdf, excel, markdown, powerpoint, word) write their temp script to `<workspace>/.syncfusion-tmp/<uniqueId>/` and delete that folder after every run, instead of writing into the skill's own `scripts/` folder. The empty `scripts/` folders are removed; `syncfusion-flutter-pdf` gets the same rule for `.dart` scripts.
- The skills check for an existing `dotnet-script` and ask the user before installing it globally; the install is pinned to 2.0.1.
- Every `#r "nuget: ..."` line in the `.csx` templates is pinned to 35.2.15. `template-ocr.csx` referenced an unpublished version (33.1.43) and built its native paths from 26.2.14; both now use 35.2.15.

## 1.0.1

- Uses the official Syncfusion logo.

## 1.0.0

- First release: 16 skills copied from [syncfusion/document-sdk-skills](https://github.com/syncfusion/document-sdk-skills) at commit `c46c067`.
- The `syncfusion-javascript-word` skill was named `syncfusion-javascript-docx`, which did not match its folder, so it now uses the folder name.
- `syncfusion-dotnet-document-chunking`: removed a byte-order mark before the frontmatter so the skill loads.
